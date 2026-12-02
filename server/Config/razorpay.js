import Razorpay from "razorpay";
import dotenv from "dotenv";

dotenv.config();

console.log("RAZORPAY CONFIG CHECK");
console.log("Key ID:", process.env.RAZORPAY_KEY_ID);
console.log(
    "Secret loaded:",
    Boolean(process.env.RAZORPAY_KEY_SECRET)
);

export const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
});