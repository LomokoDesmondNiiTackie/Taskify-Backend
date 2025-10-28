import { Router } from "express";
import asyncHandler from "express-async-handler";
import { authenticateJWT } from "../../../../middleware/auth.middleware";
import { deleteTask } from "./delete.controller";

const router = Router();
// Define the delete task route with authentication and async handler
router.delete("/delete", authenticateJWT, asyncHandler(deleteTask));

export default router;
