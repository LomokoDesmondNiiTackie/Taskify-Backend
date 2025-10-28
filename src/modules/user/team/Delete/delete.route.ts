import { Router } from "express";
import asyncHandler from "express-async-handler";
import { authenticateJWT } from "../../../../middleware/auth.middleware";
import { deleteTeam } from "./delete.controller";

const router = Router();
// Define the delete team route with authentication and async handler
router.delete("/delete", authenticateJWT, asyncHandler(deleteTeam));

export default router;
