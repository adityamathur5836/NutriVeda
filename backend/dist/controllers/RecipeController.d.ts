import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
export declare class RecipeController {
    static getRecipes(req: AuthenticatedRequest, res: Response): Promise<void>;
    static getRecipeById(req: AuthenticatedRequest, res: Response): Promise<void>;
    static createRecipe(req: AuthenticatedRequest, res: Response): Promise<void>;
    static updateRecipe(req: AuthenticatedRequest, res: Response): Promise<void>;
    static deleteRecipe(req: AuthenticatedRequest, res: Response): Promise<void>;
}
//# sourceMappingURL=RecipeController.d.ts.map