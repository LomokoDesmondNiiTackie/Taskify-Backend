import { Router } from "express";
import asyncHandler from "express-async-handler";
import { validateSignup } from "./signup.validation";
import { signupUser } from "./signup.controller";

const router = Router();
// Define the signup route with validation and async handler
router.post("/signup", validateSignup, asyncHandler(signupUser));


export default router;