import User from "../models/user.model.js";
import { RegisterDTO, LoginDTO, UpdateProfileDTO } from "../dtos/auth.dto.js";
import { hashPassword, comparePassword } from "../utils/password.util.js";
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from "../utils/jwt.util.js";

export class AuthService {
  async register(dto: RegisterDTO) {
    const existingUser = await User.findOne({
      where: { email: dto.email },
    });

    if (existingUser) {
      throw new Error("User with this email already exists");
    }

    const hashedPassword = await hashPassword(dto.password);

    const user = await User.create({
      ...dto.toDatabase(),
      password: hashedPassword,
    } as any);

    const accessToken = generateAccessToken(user.id, user.role);
    const refreshToken = generateRefreshToken(user.id);

    return {
      user,
      tokens: {
        accessToken,
        refreshToken,
      },
    };
  }

  async login(dto: LoginDTO) {
    const user = await User.findOne({
      where: { email: dto.email },
    });

    if (!user) {
      throw new Error("User not found");
    }

    const isPasswordValid = await comparePassword(dto.password, user.password);

    if (!isPasswordValid) {
      throw new Error("Invalid password");
    }

    const accessToken = generateAccessToken(user.id, user.role);
    const refreshToken = generateRefreshToken(user.id);

    return {
      user,
      tokens: {
        accessToken,
        refreshToken,
      },
    };
  }

  async refreshToken(refreshToken: string) {
    const decoded = verifyRefreshToken(refreshToken);

    if (!decoded) {
      throw new Error("Invalid refresh token");
    }

    const user = await User.findByPk(decoded.userId);

    if (!user) {
      throw new Error("User not found");
    }

    const newAccessToken = generateAccessToken(user.id, user.role);
    const newRefreshToken = generateRefreshToken(user.id);

    return {
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
    };
  }

  async getProfile(userId: string) {
    const user = await User.findByPk(userId);

    if (!user) {
      throw new Error("User not found");
    }

    return user;
  }

  async updateProfile(userId: string, dto: UpdateProfileDTO) {
    const user = await User.findByPk(userId);

    if (!user) {
      throw new Error("User not found");
    }

    await user.update(dto.toDatabase() as any);

    return user;
  }
}

export default new AuthService();