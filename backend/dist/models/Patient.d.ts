import { Patient, PatientCreateRequest } from '@/types';
export declare class PatientModel {
    static findById(id: string): Promise<Patient | null>;
    static findByDoctorId(doctorId: string, page?: number, limit?: number): Promise<{
        patients: Patient[];
        total: number;
    }>;
    static create(patientData: PatientCreateRequest, doctorId: string): Promise<Patient>;
    static updateById(id: string, updates: Partial<PatientCreateRequest>, doctorId: string): Promise<Patient | null>;
    static deleteById(id: string, doctorId: string): Promise<boolean>;
    static searchPatients(doctorId: string, searchTerm: string, doshaType?: string, page?: number, limit?: number): Promise<{
        patients: Patient[];
        total: number;
    }>;
    static getPatientStats(doctorId: string): Promise<any>;
    static calculateBMI(weight: number, height: number): Promise<number>;
}
//# sourceMappingURL=Patient.d.ts.map