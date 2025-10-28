import { Router } from "express";
import asyncHandler from "express-async-handler";
import { authenticateJWT } from "../../../../middleware/auth.middleware";
import { updateTask } from "./update.controller";

const router = Router();
// Define the update task route with authentication and async handler
router.put("/update", authenticateJWT, asyncHandler(updateTask));

export default router;
