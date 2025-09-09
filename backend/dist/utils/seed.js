"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const database_1 = require("./database");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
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
        const foods = [
            {
                name: 'Basmati Rice',
                category: 'Grains',
                calories_per_100g: 365,
                protein_per_100g: 7.1,
                carbs_per_100g: 78,
                fat_per_100g: 0.9,
                fiber_per_100g: 1.3,
                vitamins: { 'B1': 0.07, 'B3': 1.6 },
                minerals: { 'Iron': 0.8, 'Magnesium': 25 },
                rasa: ['sweet'],
                virya: 'cooling',
                vipaka: 'sweet',
                dosha_effects: { vata: 'decrease', pitta: 'decrease', kapha: 'increase' },
                seasonal_suitability: ['summer', 'spring'],
                preparation_methods: ['boiled', 'steamed']
            },
            {
                name: 'Turmeric',
                category: 'Spices',
                calories_per_100g: 354,
                protein_per_100g: 7.8,
                carbs_per_100g: 65,
                fat_per_100g: 10,
                fiber_per_100g: 21,
                vitamins: { 'C': 25.9, 'B6': 1.8 },
                minerals: { 'Iron': 41.4, 'Manganese': 7.8 },
                rasa: ['bitter', 'pungent'],
                virya: 'heating',
                vipaka: 'pungent',
                dosha_effects: { vata: 'neutral', pitta: 'increase', kapha: 'decrease' },
                seasonal_suitability: ['winter', 'monsoon'],
                preparation_methods: ['powder', 'paste', 'fresh']
            },
            {
                name: 'Ghee',
                category: 'Dairy',
                calories_per_100g: 900,
                protein_per_100g: 0.3,
                carbs_per_100g: 0,
                fat_per_100g: 100,
                fiber_per_100g: 0,
                vitamins: { 'A': 840, 'E': 2.8 },
                minerals: { 'Calcium': 4 },
                rasa: ['sweet'],
                virya: 'heating',
                vipaka: 'sweet',
                dosha_effects: { vata: 'decrease', pitta: 'neutral', kapha: 'increase' },
                seasonal_suitability: ['winter', 'monsoon'],
                preparation_methods: ['clarified', 'melted']
            },
            {
                name: 'Spinach',
                category: 'Vegetables',
                calories_per_100g: 23,
                protein_per_100g: 2.9,
                carbs_per_100g: 3.6,
                fat_per_100g: 0.4,
                fiber_per_100g: 2.2,
                vitamins: { 'A': 469, 'C': 28.1, 'K': 483 },
                minerals: { 'Iron': 2.7, 'Calcium': 99 },
                rasa: ['bitter', 'astringent'],
                virya: 'cooling',
                vipaka: 'pungent',
                dosha_effects: { vata: 'increase', pitta: 'decrease', kapha: 'decrease' },
                seasonal_suitability: ['winter', 'spring'],
                preparation_methods: ['sauteed', 'steamed', 'raw']
            },
            {
                name: 'Ginger',
                category: 'Spices',
                calories_per_100g: 80,
                protein_per_100g: 1.8,
                carbs_per_100g: 18,
                fat_per_100g: 0.8,
                fiber_per_100g: 2,
                vitamins: { 'C': 5, 'B6': 0.16 },
                minerals: { 'Potassium': 415, 'Magnesium': 43 },
                rasa: ['pungent'],
                virya: 'heating',
                vipaka: 'sweet',
                dosha_effects: { vata: 'decrease', pitta: 'increase', kapha: 'decrease' },
                seasonal_suitability: ['winter', 'monsoon'],
                preparation_methods: ['fresh', 'dried', 'paste']
            }
        ];
        for (const food of foods) {
            await (0, database_1.query)(`
        INSERT INTO foods (
          name, category, calories_per_100g, protein_per_100g, carbs_per_100g,
          fat_per_100g, fiber_per_100g, vitamins, minerals, rasa, virya, vipaka,
          dosha_effects, seasonal_suitability, preparation_methods
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)
        ON CONFLICT (name) DO NOTHING
      `, [
                food.name, food.category, food.calories_per_100g, food.protein_per_100g,
                food.carbs_per_100g, food.fat_per_100g, food.fiber_per_100g,
                JSON.stringify(food.vitamins), JSON.stringify(food.minerals),
                food.rasa, food.virya, food.vipaka, JSON.stringify(food.dosha_effects),
                food.seasonal_suitability, food.preparation_methods
            ]);
        }
        console.log('✅ Sample foods seeded');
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
        ON CONFLICT DO NOTHING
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