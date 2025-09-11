import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import { PatientModel } from '../models/Patient';
import { CustomError } from '../middleware/errorHandler';
import { PatientCreateRequest } from '@/types';

export class PatientController {
  static async getPatients(req: AuthenticatedRequest, res: Response): Promise<void> {
    const doctorId = req.user!.id;
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const search = req.query.search as string;
    const doshaType = req.query.dosha_type as string;

    let result;
    if (search || doshaType) {
      result = await PatientModel.searchPatients(doctorId, search, doshaType, page, limit);
    } else {
      result = await PatientModel.findByDoctorId(doctorId, page, limit);
    }

    const totalPages = Math.ceil(result.total / limit);

    res.status(200).json({
      success: true,
      data: result.patients,
      pagination: {
        page,
        limit,
        total: result.total,
        totalPages
      }
    });
  }

  static async getPatientById(req: AuthenticatedRequest, res: Response): Promise<void> {
    const { id } = req.params;
    const doctorId = req.user!.id;

    const patient = await PatientModel.findById(id);
    if (!patient) {
      throw new CustomError('Patient not found', 404);
    }

    // Check if patient belongs to the authenticated doctor
    if (patient.doctor_id !== doctorId) {
      throw new CustomError('Access denied', 403);
    }

    res.status(200).json({
      success: true,
      data: patient
    });
  }

  static async createPatient(req: AuthenticatedRequest, res: Response): Promise<void> {
    const doctorId = req.user!.id;
    const patientData: PatientCreateRequest = req.body;

    const newPatient = await PatientModel.create(patientData, doctorId);

    res.status(201).json({
      success: true,
      data: newPatient,
      message: 'Patient created successfully'
    });
  }

  static async updatePatient(req: AuthenticatedRequest, res: Response): Promise<void> {
    const { id } = req.params;
    const doctorId = req.user!.id;
    const updates: Partial<PatientCreateRequest> = req.body;

    const updatedPatient = await PatientModel.updateById(id, updates, doctorId);
    if (!updatedPatient) {
      throw new CustomError('Patient not found or access denied', 404);
    }

    res.status(200).json({
      success: true,
      data: updatedPatient,
      message: 'Patient updated successfully'
    });
  }

  static async deletePatient(req: AuthenticatedRequest, res: Response): Promise<void> {
    const { id } = req.params;
    const doctorId = req.user!.id;

    const deleted = await PatientModel.deleteById(id, doctorId);
    if (!deleted) {
      throw new CustomError('Patient not found or access denied', 404);
    }

    res.status(200).json({
      success: true,
      message: 'Patient deleted successfully'
    });
  }

  static async getPatientStats(req: AuthenticatedRequest, res: Response): Promise<void> {
    const doctorId = req.user!.id;

    const stats = await PatientModel.getPatientStats(doctorId);

    res.status(200).json({
      success: true,
      data: stats
    });
  }
}
