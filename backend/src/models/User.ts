import { query } from '../utils/database';
import { User, RegisterRequest } from '@/types';
import bcrypt from 'bcryptjs';

export class UserModel {
  static async findByEmail(email: string): Promise<User | null> {
    const result = await query(
      'SELECT * FROM users WHERE email = $1',
      [email]
    );
    
    return result.rows[0] || null;
  }

  static async findById(id: string): Promise<User | null> {
    const result = await query(
      'SELECT * FROM users WHERE id = $1',
      [id]
    );
    
    return result.rows[0] || null;
  }

  static async create(userData: RegisterRequest): Promise<User> {
    const { email, password, name, role = 'doctor' } = userData;
    
    // Hash password
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    
    const result = await query(
      `INSERT INTO users (email, password, name, role) 
       VALUES ($1, $2, $3, $4) 
       RETURNING *`,
      [email, hashedPassword, name, role]
    );
    
    return result.rows[0];
  }

  static async updateById(id: string, updates: Partial<User>): Promise<User | null> {
    const allowedFields = ['name', 'email'];
    const updateFields = Object.keys(updates)
      .filter(key => allowedFields.includes(key))
      .map((key, index) => `${key} = $${index + 2}`)
      .join(', ');
    
    if (!updateFields) {
      throw new Error('No valid fields to update');
    }
    
    const values = [id, ...Object.keys(updates)
      .filter(key => allowedFields.includes(key))
      .map(key => updates[key as keyof User])
    ];
    
    const result = await query(
      `UPDATE users SET ${updateFields}, updated_at = CURRENT_TIMESTAMP 
       WHERE id = $1 
       RETURNING *`,
      values
    );
    
    return result.rows[0] || null;
  }

  static async updatePassword(id: string, newPassword: string): Promise<boolean> {
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(newPassword, saltRounds);
    
    const result = await query(
      'UPDATE users SET password = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2',
      [hashedPassword, id]
    );
    
    return result.rowCount > 0;
  }

  static async deleteById(id: string): Promise<boolean> {
    const result = await query(
      'DELETE FROM users WHERE id = $1',
      [id]
    );
    
    return result.rowCount > 0;
  }

  static async verifyPassword(plainPassword: string, hashedPassword: string): Promise<boolean> {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }

  static async getAllDoctors(): Promise<User[]> {
    const result = await query(
      'SELECT id, email, name, role, created_at, updated_at FROM users WHERE role = $1 ORDER BY name',
      ['doctor']
    );
    
    return result.rows;
  }

  static async getUserStats(): Promise<any> {
    const result = await query(`
      SELECT 
        COUNT(*) as total_users,
        COUNT(CASE WHEN role = 'doctor' THEN 1 END) as total_doctors,
        COUNT(CASE WHEN role = 'admin' THEN 1 END) as total_admins,
        COUNT(CASE WHEN created_at >= CURRENT_DATE - INTERVAL '30 days' THEN 1 END) as new_users_last_30_days
      FROM users
    `);
    
    return result.rows[0];
  }
}
