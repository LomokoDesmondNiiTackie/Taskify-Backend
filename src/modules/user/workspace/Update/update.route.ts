import { Router } from "express";
import asyncHandler from "express-async-handler";
import { authenticateJWT } from "../../../../middleware/auth.middleware";
import { updateWorkspace } from "./update.controller";

const router = Router();
// Define the update workspace route with authentication and async handler
router.put("/update", authenticateJWT, asyncHandler(updateWorkspace));

export default router;
