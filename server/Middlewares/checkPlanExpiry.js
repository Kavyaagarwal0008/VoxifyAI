import User from "../Models/user.model.js";

export const checkPlanExpiry = async(req, res, next) => {
    try {

        const user = await User.findById(req.userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // Check if Pro plan has expired
        if (
            user.plan === "pro" &&
            user.proExpiresAt &&
            new Date(user.proExpiresAt) <= new Date()
        ) {

            user.plan = "free";
            user.proExpiresAt = null;
            user.requestLimit = 200;

            await user.save();

            console.log("Pro plan expired. User moved to Free plan.");
        }

        // Store updated user in request
        req.user = user;

        next();

    } catch (error) {

        console.log("Plan expiry check error:", error);

        return res.status(500).json({
            success: false,
            message: "Plan verification failed"
        });
    }
};