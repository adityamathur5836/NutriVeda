"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FoodController = void 0;
const Food_1 = require("../models/Food");
const errorHandler_1 = require("../middleware/errorHandler");
class FoodController {
    static async searchFoods(req, res) {
        const searchQuery = {
            search: req.query.search,
            category: req.query.category,
            rasa: req.query.rasa ? req.query.rasa.split(',').map(r => r.trim()) : undefined,
            virya: req.query.virya,
            dosha_compatibility: req.query.dosha_compatibility,
            page: parseInt(req.query.page) || 1,
            limit: parseInt(req.query.limit) || 20
        };
        const result = await Food_1.FoodModel.search(searchQuery);
        const totalPages = Math.ceil(result.total / searchQuery.limit);
        res.status(200).json({
            success: true,
            data: result.foods,
            pagination: {
                page: searchQuery.page,
                limit: searchQuery.limit,
                total: result.total,
                totalPages
            }
        });
    }
    static async getFoodById(req, res) {
        const { id } = req.params;
        const food = await Food_1.FoodModel.findById(id);
        if (!food) {
            throw new errorHandler_1.CustomError('Food not found', 404);
        }
        res.status(200).json({
            success: true,
            data: food
        });
    }
    static async getCategories(req, res) {
        const categories = await Food_1.FoodModel.getCategories();
        res.status(200).json({
            success: true,
            data: categories
        });
    }
    static async getDoshaCompatibleFoods(req, res) {
        const { doshaType } = req.params;
        const limit = parseInt(req.query.limit) || 20;
        if (!['vata', 'pitta', 'kapha'].includes(doshaType)) {
            throw new errorHandler_1.CustomError('Invalid dosha type', 400);
        }
        const foods = await Food_1.FoodModel.getDoshaCompatibleFoods(doshaType, limit);
        res.status(200).json({
            success: true,
            data: foods
        });
    }
    static async calculateNutrition(req, res) {
        const { foodId, quantity, unit } = req.body;
        if (!foodId || !quantity || !unit) {
            throw new errorHandler_1.CustomError('Food ID, quantity, and unit are required', 400);
        }
        if (quantity <= 0) {
            throw new errorHandler_1.CustomError('Quantity must be greater than 0', 400);
        }
        try {
            const nutrition = await Food_1.FoodModel.calculateNutrition(foodId, quantity, unit);
            res.status(200).json({
                success: true,
                data: {
                    foodId,
                    quantity,
                    unit,
                    nutrition
                }
            });
        }
        catch (error) {
            if (error instanceof Error && error.message === 'Food not found') {
                throw new errorHandler_1.CustomError('Food not found', 404);
            }
            throw error;
        }
    }
}
exports.FoodController = FoodController;
//# sourceMappingURL=FoodController.js.map