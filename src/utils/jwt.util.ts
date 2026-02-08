import jwt, { SignOptions } from "jsonwebtoken";
import { env } from "../config/env.js";

export const generateAccessToken = (userId: string, role: string): string => {
  return jwt.sign(
    { userId, role },
    env.JWT_SECRET as string,
    { expiresIn: "7d" } 
  );
};

export const generateRefreshToken = (userId: string): string => {
  return jwt.sign(
    { userId },
    env.JWT_REFRESH_SECRET as string,
    { expiresIn: "30d" } 
  );
};

export const verifyAccessToken = (token: string): any => {
  try {
    return jwt.verify(token, env.JWT_SECRET as string);
  } catch (error) {
    return null;
  }
};

export const verifyRefreshToken = (token: string): any => {
  try {
    return jwt.verify(token, env.JWT_REFRESH_SECRET as string);
  } catch (error) {
    return null;
  }
};