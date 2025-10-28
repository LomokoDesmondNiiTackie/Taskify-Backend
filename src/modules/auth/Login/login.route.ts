import { Router } from "express";
import asyncHandler from "express-async-handler";
import { loginUser } from "./login.controller";
import { validateLogin } from "./login.validation";

const router = Router();
// Define the login route with validation and async handler
router.post("/login", validateLogin, asyncHandler(loginUser));

export default router;
