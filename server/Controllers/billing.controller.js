import { razorpay } from "../Config/razorpay.js";
import Billing from "../Models/billing.model.js";
import crypto from "crypto";
import User from "../Models/user.model.js";


export const createOrder = async(req, res) => {
    try {
        const { plan } = req.body;
        const userId = req.userId;

        if (plan !== "pro") {
            return res.status(400).json({
                success: false,
                message: "Invalid plan"
            });
        }

        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // Check if current Pro plan is still active
        if (
            user.plan === "pro" &&
            user.proExpiresAt &&
            new Date(user.proExpiresAt) > new Date()
        ) {
            return res.status(400).json({
                success: false,
                message: "Pro plan is already active"
            });
        }

        const amount = 699;

        const order = await razorpay.orders.create({
            amount: amount * 100,
            currency: "INR",
            receipt: `receipt_${Date.now()}`,
        });

        await Billing.create({
            userId,
            amount,
            plan,
            orderId: order.id,
            status: "created"
        });

        return res.json({
            success: true,
            order,
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Order creation failed",
        });
    }
};


export const verifyBilling = async(req, res) => {
    try {

        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature
        } = req.body;

        const userId = req.userId;

        // Generate signature
        const sign = crypto
            .createHmac(
                "sha256",
                process.env.RAZORPAY_KEY_SECRET
            )
            .update(
                razorpay_order_id + "|" + razorpay_payment_id
            )
            .digest("hex");


        // Verify signature
        if (sign !== razorpay_signature) {
            return res.status(400).json({
                success: false,
                message: "Payment verification failed",
            });
        }


        // Find billing using ORDER ID
        const billing = await Billing.findOneAndUpdate({
            orderId: razorpay_order_id,
            userId
        }, {
            paymentId: razorpay_payment_id,
            status: "paid"
        }, {
            new: true
        });


        if (!billing) {
            return res.status(404).json({
                success: false,
                message: "Billing record not found"
            });
        }


        // 3 months
        const expiryDate = new Date();

        expiryDate.setMonth(
            expiryDate.getMonth() + 3
        );


        // Upgrade user
        const user = await User.findByIdAndUpdate(
            userId, {
                plan: "pro",
                proExpiresAt: expiryDate,

                // Unlimited for Pro
                requestLimit: -1
            }, {
                new: true
            }
        );


        return res.json({
            success: true,
            user
        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Payment verification failed",
        });
    }
};