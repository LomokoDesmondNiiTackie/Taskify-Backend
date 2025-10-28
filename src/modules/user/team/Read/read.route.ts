import { Router } from "express";
import asyncHandler from "express-async-handler";
import { authenticateJWT } from "../../../../middleware/auth.middleware";
import { readTeam } from "./read.controller";


const router = Router();
// Define the read team route with authentication and async handler
router.post("/read", authenticateJWT, asyncHandler(readTeam));

export default router;
