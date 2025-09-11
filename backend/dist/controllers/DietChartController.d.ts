import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
export declare class DietChartController {
    static getDietCharts(req: AuthenticatedRequest, res: Response): Promise<void>;
    static getDietChartById(req: AuthenticatedRequest, res: Response): Promise<void>;
    static createDietChart(req: AuthenticatedRequest, res: Response): Promise<void>;
    static updateDietChart(req: AuthenticatedRequest, res: Response): Promise<void>;
    static deleteDietChart(req: AuthenticatedRequest, res: Response): Promise<void>;
    static generateDietChart(req: AuthenticatedRequest, res: Response): Promise<void>;
}
//# sourceMappingURL=DietChartController.d.ts.map