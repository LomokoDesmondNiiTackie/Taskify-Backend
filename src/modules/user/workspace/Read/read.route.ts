import { Router } from "express";
import asyncHandler from "express-async-handler";
import { authenticateJWT } from "../../../../middleware/auth.middleware";
import { readWorkspace } from "./read.controller";


const router = Router();
// Define the read workspace route with authentication and async handler
router.post("/read", authenticateJWT, asyncHandler(readWorkspace));

export default router;
