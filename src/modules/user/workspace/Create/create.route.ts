import { Router } from "express";
import asyncHandler from "express-async-handler";
import { authenticateJWT } from "../../../../middleware/auth.middleware";
import { createWorkspace } from "./create.controller";

const router = Router();
// Define the create workspace route with authentication and async handler
router.post("/create", authenticateJWT, asyncHandler(createWorkspace));

export default router;
