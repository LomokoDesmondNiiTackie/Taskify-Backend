import { Router } from "express";
import asyncHandler from "express-async-handler";
import { authenticateJWT } from "../../../../middleware/auth.middleware";
import { createTask } from "./create.controller";

const router = Router();
// Define the create task route with authentication and async handler
router.post("/create", authenticateJWT, asyncHandler(createTask));

export default router;
