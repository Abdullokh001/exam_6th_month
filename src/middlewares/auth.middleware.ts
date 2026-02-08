import { Request, Response, NextFunction } from "express";
import { verifyAccessToken } from "../utils/jwt.util.js";

export interface AuthRequest extends Request {
  user?: {
    userId: string;
    role: string;
  };
}

export const auth_middleware = (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).send({
        success: false,
        message: "No token provided",
      });
    }

    const decoded = verifyAccessToken(token);

    if (!decoded) {
      return res.status(401).send({
        success: false,
        message: "Invalid or expired token",
      });
    }

    req.user = decoded;
    next();
  } catch (error: any) {
    res.status(401).send({
      success: false,
      message: "Authentication failed",
    });
  }
};

export const admin_middleware = (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).send({
        success: false,
        message: "No token provided",
      });
    }

    const decoded = verifyAccessToken(token);

    if (!decoded) {
      return res.status(401).send({
        success: false,
        message: "Invalid or expired token",
      });
    }

    if (decoded.role !== "admin") {
      return res.status(403).send({
        success: false,
        message: "Access denied. Admin role required",
      });
    }

    req.user = decoded;
    next();
  } catch (error: any) {
    res.status(401).send({
      success: false,
      message: "Authentication failed",
    });
  }
};