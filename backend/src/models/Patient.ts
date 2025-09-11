import { query } from '../utils/database';
import { Patient, PatientCreateRequest } from '@/types';

export class PatientModel {
  static async findById(id: string): Promise<Patient | null> {
    const result = await query(
      'SELECT * FROM patients WHERE id = $1',
      [id]
    );
    
    return result.rows[0] || null;
  }

  static async findByDoctorId(doctorId: string, page: number = 1, limit: number = 10): Promise<{ patients: Patient[], total: number }> {
    const offset = (page - 1) * limit;
    
    const [patientsResult, countResult] = await Promise.all([
      query(
        `SELECT * FROM patients 
         WHERE doctor_id = $1 
         ORDER BY created_at DESC 
         LIMIT $2 OFFSET $3`,
        [doctorId, limit, offset]
      ),
      query(
        'SELECT COUNT(*) FROM patients WHERE doctor_id = $1',
        [doctorId]
      )
    ]);
    
    return {
      patients: patientsResult.rows,
      total: parseInt(countResult.rows[0].count)
    };
  }

  static async create(patientData: PatientCreateRequest, doctorId: string): Promise<Patient> {
    const {
      name,
      age,
      gender,
      weight,
      height,
      dosha_type,
      lifestyle_habits,
      digestion_patterns,
      health_goals,
      medical_conditions = [],
      allergies = []
    } = patientData;
    
    const result = await query(
      `INSERT INTO patients (
        name, age, gender, weight, height, dosha_type, 
        lifestyle_habits, digestion_patterns, health_goals, 
        medical_conditions, allergies, doctor_id
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12) 
      RETURNING *`,
      [
        name, age, gender, weight, height, dosha_type,
        lifestyle_habits, digestion_patterns, health_goals,
        medical_conditions, allergies, doctorId
      ]
    );
    
    return result.rows[0];
  }

  static async updateById(id: string, updates: Partial<PatientCreateRequest>, doctorId: string): Promise<Patient | null> {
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
        .map(key => updates[key as keyof PatientCreateRequest])
    ];
    
    const result = await query(
      `UPDATE patients 
       SET ${updateFields}, updated_at = CURRENT_TIMESTAMP 
       WHERE id = $1 AND doctor_id = $2 
       RETURNING *`,
      values
    );
    
    return result.rows[0] || null;
  }

  static async deleteById(id: string, doctorId: string): Promise<boolean> {
    const result = await query(
      'DELETE FROM patients WHERE id = $1 AND doctor_id = $2',
      [id, doctorId]
    );
    
    return result.rowCount > 0;
  }

  static async searchPatients(
    doctorId: string,
    searchTerm: string,
    doshaType?: string,
    page: number = 1,
    limit: number = 10
  ): Promise<{ patients: Patient[], total: number }> {
    const offset = (page - 1) * limit;
    
    let whereClause = 'WHERE doctor_id = $1';
    let params: any[] = [doctorId];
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
      query(
        `SELECT * FROM patients 
         ${whereClause}
         ORDER BY created_at DESC 
         LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`,
        [...params, limit, offset]
      ),
      query(
        `SELECT COUNT(*) FROM patients ${whereClause}`,
        params
      )
    ]);
    
    return {
      patients: patientsResult.rows,
      total: parseInt(countResult.rows[0].count)
    };
  }

  static async getPatientStats(doctorId: string): Promise<any> {
    const result = await query(`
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

  static async calculateBMI(weight: number, height: number): Promise<number> {
    // BMI = weight (kg) / (height (m))^2
    const heightInMeters = height / 100;
    return parseFloat((weight / (heightInMeters * heightInMeters)).toFixed(1));
  }
}
