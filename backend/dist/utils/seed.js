"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const database_1 = require("./database");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const seedSimpleFoodDatabase_1 = require("./seedSimpleFoodDatabase");
const seedData = async () => {
    try {
        console.log('🌱 Starting database seeding...');
        const hashedPassword = await bcryptjs_1.default.hash('doctor123!', 12);
        const doctorResult = await (0, database_1.query)(`
      INSERT INTO users (email, password, name, role) 
      VALUES ($1, $2, $3, $4) 
      ON CONFLICT (email) DO NOTHING
      RETURNING id
    `, ['doctor@nutriveda.com', hashedPassword, 'Dr. Ayurveda Sharma', 'doctor']);
        let doctorId;
        if (doctorResult.rows.length > 0) {
            doctorId = doctorResult.rows[0].id;
            console.log('✅ Sample doctor created');
        }
        else {
            const existingDoctor = await (0, database_1.query)('SELECT id FROM users WHERE email = $1', ['doctor@nutriveda.com']);
            doctorId = existingDoctor.rows[0].id;
            console.log('ℹ️  Using existing doctor');
        }
        console.log('🥗 Seeding comprehensive food database...');
        await (0, seedSimpleFoodDatabase_1.seedSimpleFoodDatabase)();
        const patients = [
            {
                name: 'Priya Sharma',
                age: 32,
                gender: 'female',
                weight: 58.5,
                height: 162,
                dosha_type: 'vata-pitta',
                lifestyle_habits: ['sedentary work', 'irregular meals', 'stress'],
                digestion_patterns: 'Variable appetite, tends to skip meals, experiences bloating',
                health_goals: ['weight management', 'improve digestion', 'stress reduction'],
                medical_conditions: ['mild anxiety'],
                allergies: ['dairy sensitivity']
            },
            {
                name: 'Rajesh Kumar',
                age: 45,
                gender: 'male',
                weight: 78.2,
                height: 175,
                dosha_type: 'kapha',
                lifestyle_habits: ['office job', 'late dinners', 'minimal exercise'],
                digestion_patterns: 'Slow digestion, feels heavy after meals, low appetite in morning',
                health_goals: ['weight loss', 'increase energy', 'better sleep'],
                medical_conditions: ['pre-diabetes', 'high cholesterol'],
                allergies: []
            }
        ];
        for (const patient of patients) {
            await (0, database_1.query)(`
        INSERT INTO patients (
          name, age, gender, weight, height, dosha_type, lifestyle_habits,
          digestion_patterns, health_goals, medical_conditions, allergies, doctor_id
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
      `, [
                patient.name, patient.age, patient.gender, patient.weight, patient.height,
                patient.dosha_type, patient.lifestyle_habits, patient.digestion_patterns,
                patient.health_goals, patient.medical_conditions, patient.allergies, doctorId
            ]);
        }
        console.log('✅ Sample patients seeded');
        console.log('🎉 Database seeding completed successfully!');
        console.log('📧 Login with: doctor@nutriveda.com / doctor123!');
    }
    catch (error) {
        console.error('❌ Seeding failed:', error);
        throw error;
    }
    finally {
        await (0, database_1.closePool)();
    }
};
if (require.main === module) {
    seedData().catch(console.error);
}
exports.default = seedData;
//# sourceMappingURL=seed.js.map