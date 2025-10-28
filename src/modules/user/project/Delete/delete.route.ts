import { Router } from "express";
import asyncHandler from "express-async-handler";
import { authenticateJWT } from "../../../../middleware/auth.middleware";
import { deleteProject } from "./delete.controller";

const router = Router();
// Define the delete project route with authentication and async handler
router.delete("/delete", authenticateJWT, asyncHandler(deleteProject));

export default router;
