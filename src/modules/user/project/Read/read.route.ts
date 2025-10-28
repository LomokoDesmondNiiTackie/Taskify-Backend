import { Router } from "express";
import asyncHandler from "express-async-handler";
import { authenticateJWT } from "../../../../middleware/auth.middleware";
import { readProject } from "./read.controller";


const router = Router();
// Define the read project route with authentication and async handler
router.post("/read", authenticateJWT, asyncHandler(readProject));

export default router;
