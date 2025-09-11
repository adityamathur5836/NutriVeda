import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import { FoodModel } from '../models/Food';
import { CustomError } from '../middleware/errorHandler';
import { FoodSearchQuery } from '@/types';

export class FoodController {
  static async searchFoods(req: AuthenticatedRequest, res: Response): Promise<void> {
    const searchQuery: FoodSearchQuery = {
      search: req.query.search as string,
      category: req.query.category as string,
      rasa: req.query.rasa ? (req.query.rasa as string).split(',').map(r => r.trim()) : undefined,
      virya: req.query.virya as 'heating' | 'cooling',
      dosha_compatibility: req.query.dosha_compatibility as 'vata' | 'pitta' | 'kapha',
      page: parseInt(req.query.page as string) || 1,
      limit: parseInt(req.query.limit as string) || 20
    };

    const result = await FoodModel.search(searchQuery);
    const totalPages = Math.ceil(result.total / searchQuery.limit!);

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

  static async getFoodById(req: AuthenticatedRequest, res: Response): Promise<void> {
    const { id } = req.params;

    const food = await FoodModel.findById(id);
    if (!food) {
      throw new CustomError('Food not found', 404);
    }

    res.status(200).json({
      success: true,
      data: food
    });
  }

  static async getCategories(req: AuthenticatedRequest, res: Response): Promise<void> {
    const categories = await FoodModel.getCategories();

    res.status(200).json({
      success: true,
      data: categories
    });
  }

  static async getDoshaCompatibleFoods(req: AuthenticatedRequest, res: Response): Promise<void> {
    const { doshaType } = req.params;
    const limit = parseInt(req.query.limit as string) || 20;

    if (!['vata', 'pitta', 'kapha'].includes(doshaType)) {
      throw new CustomError('Invalid dosha type', 400);
    }

    const foods = await FoodModel.getDoshaCompatibleFoods(doshaType, limit);

    res.status(200).json({
      success: true,
      data: foods
    });
  }

  static async calculateNutrition(req: AuthenticatedRequest, res: Response): Promise<void> {
    const { foodId, quantity, unit } = req.body;

    if (!foodId || !quantity || !unit) {
      throw new CustomError('Food ID, quantity, and unit are required', 400);
    }

    if (quantity <= 0) {
      throw new CustomError('Quantity must be greater than 0', 400);
    }

    try {
      const nutrition = await FoodModel.calculateNutrition(foodId, quantity, unit);

      res.status(200).json({
        success: true,
        data: {
          foodId,
          quantity,
          unit,
          nutrition
        }
      });
    } catch (error) {
      if (error instanceof Error && error.message === 'Food not found') {
        throw new CustomError('Food not found', 404);
      }
      throw error;
    }
  }
}
