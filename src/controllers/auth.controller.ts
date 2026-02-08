import { Response, NextFunction } from "express";
import { AuthRequest } from "../middlewares/auth.middleware.js";
import User from "../models/user.model.js";
import { RegisterDTO, LoginDTO, UpdateProfileDTO, ResponseUserDTO } from "../dtos/auth.dto.js";
import { hashPassword, comparePassword } from "../utils/password.util.js";
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from "../utils/jwt.util.js";

export const register = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const dto = new RegisterDTO(req.body);
    const error = dto.validate();
    if (error) {
      return res.status(400).send({ success: false, message: error });
    }

    const existingUser = await User.findOne({ where: { email: dto.email } });
    if (existingUser) {
      return res.status(409).send({ success: false, message: "User already exists" });
    }

    const hashedPassword = await hashPassword(dto.password);
    const user = await User.create({ ...dto.toDatabase(), password: hashedPassword } as any);

    const accessToken = generateAccessToken(user.id, user.role);
    const refreshToken = generateRefreshToken(user.id);
    const response = new ResponseUserDTO(user);

    res.status(201).send({
      success: true,
      message: "User registered successfully",
      data: response.toJSON(),
      tokens: { accessToken, refreshToken },
    });
  } catch (error: any) {
    res.status(500).send({ success: false, message: error.message });
  }
};

export const login = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const dto = new LoginDTO(req.body);
    const error = dto.validate();
    if (error) {
      return res.status(400).send({ success: false, message: error });
    }

    const user = await User.findOne({ where: { email: dto.email } });
    if (!user) {
      return res.status(404).send({ success: false, message: "User not found" });
    }

    const isPasswordValid = await comparePassword(dto.password, user.password);
    if (!isPasswordValid) {
      return res.status(401).send({ success: false, message: "Invalid password" });
    }

    const accessToken = generateAccessToken(user.id, user.role);
    const refreshToken = generateRefreshToken(user.id);
    const response = new ResponseUserDTO(user);

    res.status(200).send({
      success: true,
      message: "Login successful",
      data: response.toJSON(),
      tokens: { accessToken, refreshToken },
    });
  } catch (error: any) {
    res.status(500).send({ success: false, message: error.message });
  }
};

export const refresh_token = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      return res.status(400).send({ success: false, message: "Refresh token is required" });
    }

    const decoded = verifyRefreshToken(refreshToken);
    if (!decoded) {
      return res.status(401).send({ success: false, message: "Invalid refresh token" });
    }

    const user = await User.findByPk(decoded.userId);
    if (!user) {
      return res.status(404).send({ success: false, message: "User not found" });
    }

    const newAccessToken = generateAccessToken(user.id, user.role);
    const newRefreshToken = generateRefreshToken(user.id);

    res.status(200).send({
      success: true,
      message: "Token refreshed successfully",
      tokens: { accessToken: newAccessToken, refreshToken: newRefreshToken },
    });
  } catch (error: any) {
    res.status(500).send({ success: false, message: error.message });
  }
};

export const get_profile = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    if (!req.user) {
      return res.status(401).send({ success: false, message: "Unauthorized" });
    }

    const user = await User.findByPk(req.user.userId);
    if (!user) {
      return res.status(404).send({ success: false, message: "User not found" });
    }

    const response = new ResponseUserDTO(user);
    res.status(200).send({
      success: true,
      message: "Profile retrieved successfully",
      data: response.toJSON(),
    });
  } catch (error: any) {
    res.status(500).send({ success: false, message: error.message });
  }
};

export const update_profile = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    if (!req.user) {
      return res.status(401).send({ success: false, message: "Unauthorized" });
    }

    const dto = new UpdateProfileDTO(req.body);
    if (!dto.hasUpdates()) {
      return res.status(400).send({ success: false, message: "No fields to update" });
    }

    const user = await User.findByPk(req.user.userId);
    if (!user) {
      return res.status(404).send({ success: false, message: "User not found" });
    }

    await user.update(dto.toDatabase() as any);
    const response = new ResponseUserDTO(user);

    res.status(200).send({
      success: true,
      message: "Profile updated successfully",
      data: response.toJSON(),
    });
  } catch (error: any) {
    res.status(500).send({ success: false, message: error.message });
  }
};

export const logout = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    res.status(200).send({ success: true, message: "Logout successful" });
  } catch (error: any) {
    res.status(500).send({ success: false, message: error.message });
  }
};