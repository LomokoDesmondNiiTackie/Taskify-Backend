import { Router } from "express";
import asyncHandler from "express-async-handler";
import { authenticateJWT } from "../../../middleware/auth.middleware";
import { asReadNotification } from "./asRead.controller";


const router = Router();
// Define the create notification route with authentication and async handler
router.post("/as-read", authenticateJWT, asyncHandler(asReadNotification));

export default router;