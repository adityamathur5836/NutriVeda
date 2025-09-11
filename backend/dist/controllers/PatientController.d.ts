import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
export declare class PatientController {
    static getPatients(req: AuthenticatedRequest, res: Response): Promise<void>;
    static getPatientById(req: AuthenticatedRequest, res: Response): Promise<void>;
    static createPatient(req: AuthenticatedRequest, res: Response): Promise<void>;
    static updatePatient(req: AuthenticatedRequest, res: Response): Promise<void>;
    static deletePatient(req: AuthenticatedRequest, res: Response): Promise<void>;
    static getPatientStats(req: AuthenticatedRequest, res: Response): Promise<void>;
}
//# sourceMappingURL=PatientController.d.ts.map