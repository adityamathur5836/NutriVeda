"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserModel = void 0;
const database_1 = require("../utils/database");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
class UserModel {
    static async findByEmail(email) {
        const result = await (0, database_1.query)('SELECT * FROM users WHERE email = $1', [email]);
        return result.rows[0] || null;
    }
    static async findById(id) {
        const result = await (0, database_1.query)('SELECT * FROM users WHERE id = $1', [id]);
        return result.rows[0] || null;
    }
    static async create(userData) {
        const { email, password, name, role = 'doctor' } = userData;
        const saltRounds = 12;
        const hashedPassword = await bcryptjs_1.default.hash(password, saltRounds);
        const result = await (0, database_1.query)(`INSERT INTO users (email, password, name, role) 
       VALUES ($1, $2, $3, $4) 
       RETURNING *`, [email, hashedPassword, name, role]);
        return result.rows[0];
    }
    static async updateById(id, updates) {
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
                .map(key => updates[key])
        ];
        const result = await (0, database_1.query)(`UPDATE users SET ${updateFields}, updated_at = CURRENT_TIMESTAMP 
       WHERE id = $1 
       RETURNING *`, values);
        return result.rows[0] || null;
    }
    static async updatePassword(id, newPassword) {
        const saltRounds = 12;
        const hashedPassword = await bcryptjs_1.default.hash(newPassword, saltRounds);
        const result = await (0, database_1.query)('UPDATE users SET password = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2', [hashedPassword, id]);
        return result.rowCount > 0;
    }
    static async deleteById(id) {
        const result = await (0, database_1.query)('DELETE FROM users WHERE id = $1', [id]);
        return result.rowCount > 0;
    }
    static async verifyPassword(plainPassword, hashedPassword) {
        return await bcryptjs_1.default.compare(plainPassword, hashedPassword);
    }
    static async getAllDoctors() {
        const result = await (0, database_1.query)('SELECT id, email, name, role, created_at, updated_at FROM users WHERE role = $1 ORDER BY name', ['doctor']);
        return result.rows;
    }
    static async getUserStats() {
        const result = await (0, database_1.query)(`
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
exports.UserModel = UserModel;
//# sourceMappingURL=User.js.map