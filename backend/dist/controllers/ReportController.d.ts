import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
export declare class ReportController {
    static getReports(req: AuthenticatedRequest, res: Response): Promise<void>;
    static getPatientReports(req: AuthenticatedRequest, res: Response): Promise<void>;
    static generateReport(req: AuthenticatedRequest, res: Response): Promise<void>;
    static exportReport(req: AuthenticatedRequest, res: Response): Promise<void>;
}
//# sourceMappingURL=ReportController.d.ts.map