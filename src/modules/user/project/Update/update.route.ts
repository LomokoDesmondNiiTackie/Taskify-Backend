import { Router } from "express";
import asyncHandler from "express-async-handler";
import { authenticateJWT } from "../../../../middleware/auth.middleware";
import { updateProject } from "./update.controller";

const router = Router();
// Define the update project route with authentication and async handler
router.put("/update", authenticateJWT, asyncHandler(updateProject));

export default router;
