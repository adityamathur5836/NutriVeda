"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PatientModel = void 0;
const database_1 = require("../utils/database");
class PatientModel {
    static async findById(id) {
        const result = await (0, database_1.query)('SELECT * FROM patients WHERE id = $1', [id]);
        return result.rows[0] || null;
    }
    static async findByDoctorId(doctorId, page = 1, limit = 10) {
        const offset = (page - 1) * limit;
        const [patientsResult, countResult] = await Promise.all([
            (0, database_1.query)(`SELECT * FROM patients 
         WHERE doctor_id = $1 
         ORDER BY created_at DESC 
         LIMIT $2 OFFSET $3`, [doctorId, limit, offset]),
            (0, database_1.query)('SELECT COUNT(*) FROM patients WHERE doctor_id = $1', [doctorId])
        ]);
        return {
            patients: patientsResult.rows,
            total: parseInt(countResult.rows[0].count)
        };
    }
    static async create(patientData, doctorId) {
        const { name, age, gender, weight, height, dosha_type, lifestyle_habits, digestion_patterns, health_goals, medical_conditions = [], allergies = [] } = patientData;
        const result = await (0, database_1.query)(`INSERT INTO patients (
        name, age, gender, weight, height, dosha_type, 
        lifestyle_habits, digestion_patterns, health_goals, 
        medical_conditions, allergies, doctor_id
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12) 
      RETURNING *`, [
            name, age, gender, weight, height, dosha_type,
            lifestyle_habits, digestion_patterns, health_goals,
            medical_conditions, allergies, doctorId
        ]);
        return result.rows[0];
    }
    static async updateById(id, updates, doctorId) {
        const allowedFields = [
            'name', 'age', 'gender', 'weight', 'height', 'dosha_type',
            'lifestyle_habits', 'digestion_patterns', 'health_goals',
            'medical_conditions', 'allergies'
        ];
        const updateFields = Object.keys(updates)
            .filter(key => allowedFields.includes(key))
            .map((key, index) => `${key} = $${index + 3}`)
            .join(', ');
        if (!updateFields) {
            throw new Error('No valid fields to update');
        }
        const values = [
            id,
            doctorId,
            ...Object.keys(updates)
                .filter(key => allowedFields.includes(key))
                .map(key => updates[key])
        ];
        const result = await (0, database_1.query)(`UPDATE patients 
       SET ${updateFields}, updated_at = CURRENT_TIMESTAMP 
       WHERE id = $1 AND doctor_id = $2 
       RETURNING *`, values);
        return result.rows[0] || null;
    }
    static async deleteById(id, doctorId) {
        const result = await (0, database_1.query)('DELETE FROM patients WHERE id = $1 AND doctor_id = $2', [id, doctorId]);
        return result.rowCount > 0;
    }
    static async searchPatients(doctorId, searchTerm, doshaType, page = 1, limit = 10) {
        const offset = (page - 1) * limit;
        let whereClause = 'WHERE doctor_id = $1';
        let params = [doctorId];
        let paramIndex = 2;
        if (searchTerm) {
            whereClause += ` AND name ILIKE $${paramIndex}`;
            params.push(`%${searchTerm}%`);
            paramIndex++;
        }
        if (doshaType) {
            whereClause += ` AND dosha_type = $${paramIndex}`;
            params.push(doshaType);
            paramIndex++;
        }
        const [patientsResult, countResult] = await Promise.all([
            (0, database_1.query)(`SELECT * FROM patients 
         ${whereClause}
         ORDER BY created_at DESC 
         LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`, [...params, limit, offset]),
            (0, database_1.query)(`SELECT COUNT(*) FROM patients ${whereClause}`, params)
        ]);
        return {
            patients: patientsResult.rows,
            total: parseInt(countResult.rows[0].count)
        };
    }
    static async getPatientStats(doctorId) {
        const result = await (0, database_1.query)(`
      SELECT 
        COUNT(*) as total_patients,
        COUNT(CASE WHEN dosha_type = 'vata' THEN 1 END) as vata_patients,
        COUNT(CASE WHEN dosha_type = 'pitta' THEN 1 END) as pitta_patients,
        COUNT(CASE WHEN dosha_type = 'kapha' THEN 1 END) as kapha_patients,
        COUNT(CASE WHEN created_at >= CURRENT_DATE - INTERVAL '30 days' THEN 1 END) as new_patients_last_30_days,
        AVG(age) as average_age,
        AVG(weight) as average_weight
      FROM patients 
      WHERE doctor_id = $1
    `, [doctorId]);
        return result.rows[0];
    }
    static async calculateBMI(weight, height) {
        const heightInMeters = height / 100;
        return parseFloat((weight / (heightInMeters * heightInMeters)).toFixed(1));
    }
}
exports.PatientModel = PatientModel;
//# sourceMappingURL=Patient.js.map