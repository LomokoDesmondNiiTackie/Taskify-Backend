import { Router } from "express";
import asyncHandler from "express-async-handler";
import { authenticateJWT } from "../../../../middleware/auth.middleware";
import { createTeam } from "./create.controller";

const router = Router();
// Define the create team route with authentication and async handler
router.post("/create", authenticateJWT, asyncHandler(createTeam));

export default router;
