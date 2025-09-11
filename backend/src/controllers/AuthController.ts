import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { UserModel } from '../models/User';
import { CustomError } from '../middleware/errorHandler';
import { LoginRequest, RegisterRequest, AuthResponse } from '@/types';

export class AuthController {
  static async login(req: Request, res: Response): Promise<void> {
    const { email, password }: LoginRequest = req.body;

    // Find user by email
    const user = await UserModel.findByEmail(email);
    if (!user) {
      throw new CustomError('Invalid email or password', 401);
    }

    // Verify password
    const isPasswordValid = await UserModel.verifyPassword(password, user.password);
    if (!isPasswordValid) {
      throw new CustomError('Invalid email or password', 401);
    }

    // Generate JWT token
    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) {
      throw new CustomError('JWT secret is not configured', 500);
    }

    const token = (jwt as any).sign(
      {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role
      },
      jwtSecret,
      {
        expiresIn: process.env.JWT_EXPIRES_IN || '7d'
      }
    );

    // Remove password from user object
    const { password: _, ...userWithoutPassword } = user;

    const response: AuthResponse = {
      success: true,
      token,
      user: userWithoutPassword
    };

    res.status(200).json(response);
  }

  static async register(req: Request, res: Response): Promise<void> {
    const { email, password, name, role }: RegisterRequest = req.body;

    // Check if user already exists
    const existingUser = await UserModel.findByEmail(email);
    if (existingUser) {
      throw new CustomError('User with this email already exists', 400);
    }

    // Create new user
    const newUser = await UserModel.create({
      email,
      password,
      name,
      role: role || 'doctor'
    });

    // Generate JWT token
    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) {
      throw new CustomError('JWT secret is not configured', 500);
    }

    const token = (jwt as any).sign(
      {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
        role: newUser.role
      },
      jwtSecret,
      {
        expiresIn: process.env.JWT_EXPIRES_IN || '7d'
      }
    );

    // Remove password from user object
    const { password: _, ...userWithoutPassword } = newUser;

    const response: AuthResponse = {
      success: true,
      token,
      user: userWithoutPassword
    };

    res.status(201).json(response);
  }

  static async getProfile(req: Request, res: Response): Promise<void> {
    // This would be used with authentication middleware
    // The user info would be available in req.user
    res.status(200).json({
      success: true,
      data: (req as any).user
    });
  }
}
