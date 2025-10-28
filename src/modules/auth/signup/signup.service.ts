import bcrypt from "bcryptjs";
import { prisma } from "../../../config/prisma.db.serveless";

export const handleSignup = async (email: string, password: string, name: string) => {
  // Check user credentials from database if user already exists
  const user = await prisma.user.findUnique({
    where: { email },
  });
  // If user exists, send a message back
  if (user) {
    return { user: null, message: "User already exists, go to /login" };
  }
  // If user does not exist, hash the password and create the user
  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
      name: name,
    },
  });
  //return user object with success message
  return { user: newUser, message: "User created successfully" };
};