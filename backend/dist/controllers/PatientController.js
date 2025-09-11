"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PatientController = void 0;
const Patient_1 = require("../models/Patient");
const errorHandler_1 = require("../middleware/errorHandler");
class PatientController {
    static async getPatients(req, res) {
        const doctorId = req.user.id;
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const search = req.query.search;
        const doshaType = req.query.dosha_type;
        let result;
        if (search || doshaType) {
            result = await Patient_1.PatientModel.searchPatients(doctorId, search, doshaType, page, limit);
        }
        else {
            result = await Patient_1.PatientModel.findByDoctorId(doctorId, page, limit);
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
    static async getPatientById(req, res) {
        const { id } = req.params;
        const doctorId = req.user.id;
        const patient = await Patient_1.PatientModel.findById(id);
        if (!patient) {
            throw new errorHandler_1.CustomError('Patient not found', 404);
        }
        if (patient.doctor_id !== doctorId) {
            throw new errorHandler_1.CustomError('Access denied', 403);
        }
        res.status(200).json({
            success: true,
            data: patient
        });
    }
    static async createPatient(req, res) {
        const doctorId = req.user.id;
        const patientData = req.body;
        const newPatient = await Patient_1.PatientModel.create(patientData, doctorId);
        res.status(201).json({
            success: true,
            data: newPatient,
            message: 'Patient created successfully'
        });
    }
    static async updatePatient(req, res) {
        const { id } = req.params;
        const doctorId = req.user.id;
        const updates = req.body;
        const updatedPatient = await Patient_1.PatientModel.updateById(id, updates, doctorId);
        if (!updatedPatient) {
            throw new errorHandler_1.CustomError('Patient not found or access denied', 404);
        }
        res.status(200).json({
            success: true,
            data: updatedPatient,
            message: 'Patient updated successfully'
        });
    }
    static async deletePatient(req, res) {
        const { id } = req.params;
        const doctorId = req.user.id;
        const deleted = await Patient_1.PatientModel.deleteById(id, doctorId);
        if (!deleted) {
            throw new errorHandler_1.CustomError('Patient not found or access denied', 404);
        }
        res.status(200).json({
            success: true,
            message: 'Patient deleted successfully'
        });
    }
    static async getPatientStats(req, res) {
        const doctorId = req.user.id;
        const stats = await Patient_1.PatientModel.getPatientStats(doctorId);
        res.status(200).json({
            success: true,
            data: stats
        });
    }
}
exports.PatientController = PatientController;
//# sourceMappingURL=PatientController.js.map