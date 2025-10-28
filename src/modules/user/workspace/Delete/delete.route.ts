import { Router } from "express";
import asyncHandler from "express-async-handler";
import { authenticateJWT } from "../../../../middleware/auth.middleware";
import { deleteWorkspace } from "./delete.controller";

const router = Router();
// Define the delete workspace route with authentication and async handler
router.delete("/delete", authenticateJWT, asyncHandler(deleteWorkspace));

export default router;
