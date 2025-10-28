import { Router } from "express";
import asyncHandler from "express-async-handler";
import { authenticateJWT } from "../../../middleware/auth.middleware";
import { readNotification } from "./read.controller";


const router = Router();
// Define the create notification route with authentication and async handler
router.post("/read", authenticateJWT, asyncHandler(readNotification));

export default router;