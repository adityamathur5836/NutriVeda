"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const User_1 = require("../models/User");
const errorHandler_1 = require("../middleware/errorHandler");
class AuthController {
    static async login(req, res) {
        const { email, password } = req.body;
        const user = await User_1.UserModel.findByEmail(email);
        if (!user) {
            throw new errorHandler_1.CustomError('Invalid email or password', 401);
        }
        const isPasswordValid = await User_1.UserModel.verifyPassword(password, user.password);
        if (!isPasswordValid) {
            throw new errorHandler_1.CustomError('Invalid email or password', 401);
        }
        const jwtSecret = process.env.JWT_SECRET;
        if (!jwtSecret) {
            throw new errorHandler_1.CustomError('JWT secret is not configured', 500);
        }
        const token = jsonwebtoken_1.default.sign({
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role
        }, jwtSecret, {
            expiresIn: process.env.JWT_EXPIRES_IN || '7d'
        });
        const { password: _, ...userWithoutPassword } = user;
        const response = {
            success: true,
            token,
            user: userWithoutPassword
        };
        res.status(200).json(response);
    }
    static async register(req, res) {
        const { email, password, name, role } = req.body;
        const existingUser = await User_1.UserModel.findByEmail(email);
        if (existingUser) {
            throw new errorHandler_1.CustomError('User with this email already exists', 400);
        }
        const newUser = await User_1.UserModel.create({
            email,
            password,
            name,
            role: role || 'doctor'
        });
        const jwtSecret = process.env.JWT_SECRET;
        if (!jwtSecret) {
            throw new errorHandler_1.CustomError('JWT secret is not configured', 500);
        }
        const token = jsonwebtoken_1.default.sign({
            id: newUser.id,
            email: newUser.email,
            name: newUser.name,
            role: newUser.role
        }, jwtSecret, {
            expiresIn: process.env.JWT_EXPIRES_IN || '7d'
        });
        const { password: _, ...userWithoutPassword } = newUser;
        const response = {
            success: true,
            token,
            user: userWithoutPassword
        };
        res.status(201).json(response);
    }
    static async getProfile(req, res) {
        res.status(200).json({
            success: true,
            data: req.user
        });
    }
}
exports.AuthController = AuthController;
//# sourceMappingURL=AuthController.js.map