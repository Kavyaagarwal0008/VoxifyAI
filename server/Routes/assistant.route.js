import express from "express";

import {
    askAssistant,
    getAssistantConfig
} from "../Controllers/assistant.controller.js";

import { isAuth } from "../Middlewares/isAuth.js";
import { checkPlanExpiry } from "../Middlewares/checkPlanExpiry.js";


const assistantRouter = express.Router();


assistantRouter.get(
    "/config/:userId",
    getAssistantConfig
);


assistantRouter.post(
    "/ask",
    isAuth,
    checkPlanExpiry,
    askAssistant
);


export default assistantRouter;