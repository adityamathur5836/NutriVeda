import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
export declare class FoodController {
    static searchFoods(req: AuthenticatedRequest, res: Response): Promise<void>;
    static getFoodById(req: AuthenticatedRequest, res: Response): Promise<void>;
    static getCategories(req: AuthenticatedRequest, res: Response): Promise<void>;
    static getDoshaCompatibleFoods(req: AuthenticatedRequest, res: Response): Promise<void>;
    static calculateNutrition(req: AuthenticatedRequest, res: Response): Promise<void>;
}
//# sourceMappingURL=FoodController.d.ts.map