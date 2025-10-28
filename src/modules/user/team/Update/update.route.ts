import { Router } from "express";
import asyncHandler from "express-async-handler";
import { authenticateJWT } from "../../../../middleware/auth.middleware";
import { updateTeam } from "./update.controller";

const router = Router();
// Define the update team route with authentication and async handler
router.put("/update", authenticateJWT, asyncHandler(updateTeam));

export default router;
