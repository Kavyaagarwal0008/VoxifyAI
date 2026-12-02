import express from "express";

import { isAuth } from "../Middlewares/isAuth.js";
import { checkPlanExpiry } from "../Middlewares/checkPlanExpiry.js";

import {
    getCurrentUser,
    saveAssistant
} from "../Controllers/user.controller.js";


const userRouter = express.Router();


userRouter.get(
    "/current-user",
    isAuth,
    checkPlanExpiry,
    getCurrentUser
);


userRouter.post(
    "/save-assistant",
    isAuth,
    saveAssistant
);


export default userRouter;