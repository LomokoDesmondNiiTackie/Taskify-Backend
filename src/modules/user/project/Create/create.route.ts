import { Router } from "express";
import asyncHandler from "express-async-handler";
import { authenticateJWT } from "../../../../middleware/auth.middleware";
import { createProject } from "./create.controller";

const router = Router();
// Define the create workspace route with authentication and async handler
router.post("/create", authenticateJWT, asyncHandler(createProject));

export default router;
