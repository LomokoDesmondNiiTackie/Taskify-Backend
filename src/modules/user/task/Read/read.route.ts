import { Router } from "express";
import asyncHandler from "express-async-handler";
import { authenticateJWT } from "../../../../middleware/auth.middleware";
import { readTask } from "./read.controller";


const router = Router();
// Define the read task route with authentication and async handler
router.post("/read", authenticateJWT, asyncHandler(readTask));

export default router;
