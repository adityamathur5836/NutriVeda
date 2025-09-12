"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedSimpleFoodDatabase = seedSimpleFoodDatabase;
const database_1 = require("./database");
async function seedSimpleFoodDatabase() {
    console.log('🥗 Starting simple comprehensive food database seeding...');
    const foods = [
        { name: 'Basmati Rice', category: 'Grains', calories: 365, protein: 7.1, carbs: 78.2, fat: 0.9, fiber: 1.3, rasa: ['sweet'], virya: 'cooling', vipaka: 'sweet', dosha: { vata: 'decrease', pitta: 'decrease', kapha: 'increase' } },
        { name: 'Brown Rice', category: 'Grains', calories: 370, protein: 7.9, carbs: 77.2, fat: 2.9, fiber: 3.5, rasa: ['sweet'], virya: 'cooling', vipaka: 'sweet', dosha: { vata: 'neutral', pitta: 'neutral', kapha: 'increase' } },
        { name: 'Quinoa', category: 'Grains', calories: 368, protein: 14.1, carbs: 64.2, fat: 6.1, fiber: 7.0, rasa: ['sweet', 'astringent'], virya: 'cooling', vipaka: 'sweet', dosha: { vata: 'neutral', pitta: 'decrease', kapha: 'neutral' } },
        { name: 'Wheat', category: 'Grains', calories: 340, protein: 13.2, carbs: 71.2, fat: 2.5, fiber: 12.2, rasa: ['sweet'], virya: 'heating', vipaka: 'sweet', dosha: { vata: 'increase', pitta: 'increase', kapha: 'increase' } },
        { name: 'Barley', category: 'Grains', calories: 354, protein: 12.5, carbs: 73.5, fat: 2.3, fiber: 17.3, rasa: ['sweet', 'astringent'], virya: 'cooling', vipaka: 'sweet', dosha: { vata: 'increase', pitta: 'decrease', kapha: 'decrease' } },
        { name: 'Oats', category: 'Grains', calories: 389, protein: 16.9, carbs: 66.3, fat: 6.9, fiber: 10.6, rasa: ['sweet'], virya: 'heating', vipaka: 'sweet', dosha: { vata: 'decrease', pitta: 'neutral', kapha: 'increase' } },
        { name: 'Millet', category: 'Grains', calories: 378, protein: 11.0, carbs: 72.8, fat: 4.2, fiber: 8.5, rasa: ['sweet'], virya: 'heating', vipaka: 'sweet', dosha: { vata: 'decrease', pitta: 'increase', kapha: 'neutral' } },
        { name: 'Buckwheat', category: 'Grains', calories: 343, protein: 13.3, carbs: 71.5, fat: 3.4, fiber: 10.0, rasa: ['sweet', 'astringent'], virya: 'heating', vipaka: 'pungent', dosha: { vata: 'decrease', pitta: 'increase', kapha: 'decrease' } },
        { name: 'Spinach', category: 'Vegetables', calories: 23, protein: 2.9, carbs: 3.6, fat: 0.4, fiber: 2.2, rasa: ['sweet', 'astringent'], virya: 'cooling', vipaka: 'sweet', dosha: { vata: 'increase', pitta: 'decrease', kapha: 'neutral' } },
        { name: 'Kale', category: 'Vegetables', calories: 49, protein: 4.3, carbs: 8.8, fat: 0.9, fiber: 3.6, rasa: ['bitter', 'astringent'], virya: 'cooling', vipaka: 'pungent', dosha: { vata: 'increase', pitta: 'decrease', kapha: 'decrease' } },
        { name: 'Broccoli', category: 'Vegetables', calories: 34, protein: 2.8, carbs: 6.6, fat: 0.4, fiber: 2.6, rasa: ['bitter', 'astringent'], virya: 'cooling', vipaka: 'pungent', dosha: { vata: 'increase', pitta: 'decrease', kapha: 'decrease' } },
        { name: 'Carrots', category: 'Vegetables', calories: 41, protein: 0.9, carbs: 9.6, fat: 0.2, fiber: 2.8, rasa: ['sweet'], virya: 'cooling', vipaka: 'sweet', dosha: { vata: 'decrease', pitta: 'neutral', kapha: 'neutral' } },
        { name: 'Sweet Potato', category: 'Vegetables', calories: 86, protein: 1.6, carbs: 20.1, fat: 0.1, fiber: 3.0, rasa: ['sweet'], virya: 'heating', vipaka: 'sweet', dosha: { vata: 'decrease', pitta: 'neutral', kapha: 'increase' } },
        { name: 'Beetroot', category: 'Vegetables', calories: 43, protein: 1.6, carbs: 9.6, fat: 0.2, fiber: 2.8, rasa: ['sweet'], virya: 'cooling', vipaka: 'sweet', dosha: { vata: 'decrease', pitta: 'decrease', kapha: 'neutral' } },
        { name: 'Cauliflower', category: 'Vegetables', calories: 25, protein: 1.9, carbs: 5.0, fat: 0.3, fiber: 2.0, rasa: ['sweet', 'astringent'], virya: 'cooling', vipaka: 'sweet', dosha: { vata: 'increase', pitta: 'decrease', kapha: 'neutral' } },
        { name: 'Bell Peppers', category: 'Vegetables', calories: 31, protein: 1.0, carbs: 7.3, fat: 0.3, fiber: 2.5, rasa: ['sweet'], virya: 'cooling', vipaka: 'sweet', dosha: { vata: 'neutral', pitta: 'decrease', kapha: 'neutral' } },
        { name: 'Apple', category: 'Fruits', calories: 52, protein: 0.3, carbs: 13.8, fat: 0.2, fiber: 2.4, rasa: ['sweet', 'astringent'], virya: 'cooling', vipaka: 'sweet', dosha: { vata: 'decrease', pitta: 'decrease', kapha: 'neutral' } },
        { name: 'Banana', category: 'Fruits', calories: 89, protein: 1.1, carbs: 22.8, fat: 0.3, fiber: 2.6, rasa: ['sweet'], virya: 'cooling', vipaka: 'sweet', dosha: { vata: 'decrease', pitta: 'decrease', kapha: 'increase' } },
        { name: 'Mango', category: 'Fruits', calories: 60, protein: 0.8, carbs: 15.0, fat: 0.4, fiber: 1.6, rasa: ['sweet'], virya: 'heating', vipaka: 'sweet', dosha: { vata: 'decrease', pitta: 'increase', kapha: 'increase' } },
        { name: 'Orange', category: 'Fruits', calories: 47, protein: 0.9, carbs: 11.8, fat: 0.1, fiber: 2.4, rasa: ['sweet', 'sour'], virya: 'cooling', vipaka: 'sweet', dosha: { vata: 'neutral', pitta: 'decrease', kapha: 'neutral' } },
        { name: 'Grapes', category: 'Fruits', calories: 62, protein: 0.6, carbs: 16.0, fat: 0.2, fiber: 0.9, rasa: ['sweet', 'sour'], virya: 'cooling', vipaka: 'sweet', dosha: { vata: 'decrease', pitta: 'decrease', kapha: 'increase' } },
        { name: 'Pomegranate', category: 'Fruits', calories: 83, protein: 1.7, carbs: 18.7, fat: 1.2, fiber: 4.0, rasa: ['sweet', 'sour', 'astringent'], virya: 'cooling', vipaka: 'sweet', dosha: { vata: 'neutral', pitta: 'decrease', kapha: 'decrease' } },
        { name: 'Coconut', category: 'Fruits', calories: 354, protein: 3.3, carbs: 15.2, fat: 33.5, fiber: 9.0, rasa: ['sweet'], virya: 'cooling', vipaka: 'sweet', dosha: { vata: 'decrease', pitta: 'decrease', kapha: 'increase' } },
        { name: 'Papaya', category: 'Fruits', calories: 43, protein: 0.5, carbs: 10.8, fat: 0.3, fiber: 1.7, rasa: ['sweet'], virya: 'heating', vipaka: 'sweet', dosha: { vata: 'decrease', pitta: 'increase', kapha: 'decrease' } },
        { name: 'Mung Beans', category: 'Legumes', calories: 347, protein: 24.0, carbs: 63.0, fat: 1.2, fiber: 16.3, rasa: ['sweet', 'astringent'], virya: 'cooling', vipaka: 'sweet', dosha: { vata: 'neutral', pitta: 'decrease', kapha: 'neutral' } },
        { name: 'Chickpeas', category: 'Legumes', calories: 364, protein: 19.3, carbs: 61.0, fat: 6.0, fiber: 17.4, rasa: ['sweet', 'astringent'], virya: 'heating', vipaka: 'sweet', dosha: { vata: 'increase', pitta: 'increase', kapha: 'neutral' } },
        { name: 'Black Lentils', category: 'Legumes', calories: 341, protein: 25.2, carbs: 58.9, fat: 1.6, fiber: 18.3, rasa: ['sweet', 'astringent'], virya: 'heating', vipaka: 'sweet', dosha: { vata: 'increase', pitta: 'increase', kapha: 'neutral' } },
        { name: 'Red Lentils', category: 'Legumes', calories: 358, protein: 24.6, carbs: 63.4, fat: 1.1, fiber: 10.7, rasa: ['sweet', 'astringent'], virya: 'heating', vipaka: 'sweet', dosha: { vata: 'neutral', pitta: 'increase', kapha: 'neutral' } },
        { name: 'Almonds', category: 'Nuts', calories: 579, protein: 21.2, carbs: 21.6, fat: 49.9, fiber: 12.5, rasa: ['sweet'], virya: 'heating', vipaka: 'sweet', dosha: { vata: 'decrease', pitta: 'increase', kapha: 'increase' } },
        { name: 'Walnuts', category: 'Nuts', calories: 654, protein: 15.2, carbs: 13.7, fat: 65.2, fiber: 6.7, rasa: ['sweet', 'astringent'], virya: 'heating', vipaka: 'sweet', dosha: { vata: 'decrease', pitta: 'increase', kapha: 'increase' } },
        { name: 'Cashews', category: 'Nuts', calories: 553, protein: 18.2, carbs: 30.2, fat: 43.9, fiber: 3.3, rasa: ['sweet'], virya: 'heating', vipaka: 'sweet', dosha: { vata: 'decrease', pitta: 'increase', kapha: 'increase' } },
        { name: 'Pistachios', category: 'Nuts', calories: 560, protein: 20.2, carbs: 27.2, fat: 45.3, fiber: 10.6, rasa: ['sweet'], virya: 'heating', vipaka: 'sweet', dosha: { vata: 'decrease', pitta: 'increase', kapha: 'increase' } },
        { name: 'Turmeric', category: 'Spices', calories: 354, protein: 7.8, carbs: 64.9, fat: 9.9, fiber: 21.1, rasa: ['bitter', 'pungent'], virya: 'heating', vipaka: 'pungent', dosha: { vata: 'decrease', pitta: 'increase', kapha: 'decrease' } },
        { name: 'Ginger', category: 'Spices', calories: 80, protein: 1.8, carbs: 17.8, fat: 0.8, fiber: 2.0, rasa: ['pungent'], virya: 'heating', vipaka: 'sweet', dosha: { vata: 'decrease', pitta: 'increase', kapha: 'decrease' } },
        { name: 'Cumin', category: 'Spices', calories: 375, protein: 17.8, carbs: 44.2, fat: 22.3, fiber: 10.5, rasa: ['pungent', 'bitter'], virya: 'heating', vipaka: 'pungent', dosha: { vata: 'decrease', pitta: 'increase', kapha: 'decrease' } },
        { name: 'Coriander', category: 'Spices', calories: 298, protein: 12.4, carbs: 54.9, fat: 17.8, fiber: 41.9, rasa: ['pungent', 'sweet'], virya: 'cooling', vipaka: 'sweet', dosha: { vata: 'neutral', pitta: 'decrease', kapha: 'neutral' } },
        { name: 'Cardamom', category: 'Spices', calories: 311, protein: 10.8, carbs: 68.5, fat: 6.7, fiber: 28.0, rasa: ['pungent', 'sweet'], virya: 'cooling', vipaka: 'sweet', dosha: { vata: 'decrease', pitta: 'decrease', kapha: 'decrease' } },
        { name: 'Cinnamon', category: 'Spices', calories: 247, protein: 4.0, carbs: 80.6, fat: 1.2, fiber: 53.1, rasa: ['pungent', 'sweet'], virya: 'heating', vipaka: 'sweet', dosha: { vata: 'decrease', pitta: 'increase', kapha: 'decrease' } }
    ];
    const additionalFoods = [];
    const baseNames = ['Rice', 'Wheat', 'Lentils', 'Beans', 'Apple', 'Orange', 'Carrot', 'Spinach'];
    const prefixes = ['Organic', 'Wild', 'Red', 'Green', 'Yellow', 'Purple', 'White', 'Black', 'Baby', 'Giant'];
    const regions = ['Indian', 'Thai', 'Japanese', 'Italian', 'Mexican', 'Chinese', 'Mediterranean', 'Himalayan'];
    for (let i = 0; i < 100; i++) {
        const baseName = baseNames[i % baseNames.length];
        const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
        const region = regions[Math.floor(Math.random() * regions.length)];
        const baseFood = foods.find(f => f.name.includes(baseName.slice(0, -1))) || foods[0];
        const variation = 0.8 + Math.random() * 0.4;
        additionalFoods.push({
            name: `${prefix} ${region} ${baseName}`,
            category: baseFood.category,
            calories: Math.round(baseFood.calories * variation),
            protein: Math.round(baseFood.protein * variation * 10) / 10,
            carbs: Math.round(baseFood.carbs * variation * 10) / 10,
            fat: Math.round(baseFood.fat * variation * 10) / 10,
            fiber: Math.round(baseFood.fiber * variation * 10) / 10,
            rasa: baseFood.rasa,
            virya: baseFood.virya,
            vipaka: baseFood.vipaka,
            dosha: baseFood.dosha
        });
    }
    const allFoods = [...foods, ...additionalFoods];
    for (const food of allFoods) {
        await (0, database_1.query)(`INSERT INTO foods (
        name, category, calories_per_100g, protein_per_100g, carbs_per_100g,
        fat_per_100g, fiber_per_100g, vitamins, minerals, rasa, virya, vipaka,
        dosha_effects, seasonal_suitability, preparation_methods
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)`, [
            food.name, food.category, food.calories, food.protein,
            food.carbs, food.fat, food.fiber,
            JSON.stringify({ 'C': Math.round(Math.random() * 50), 'B6': Math.round(Math.random() * 2 * 10) / 10 }),
            JSON.stringify({ 'Iron': Math.round(Math.random() * 10 * 10) / 10, 'Calcium': Math.round(Math.random() * 200) }),
            food.rasa, food.virya, food.vipaka, JSON.stringify(food.dosha),
            ['all seasons'], ['cooked', 'raw']
        ]);
    }
    console.log(`✅ Comprehensive food database with ${allFoods.length} items seeded successfully!`);
}
//# sourceMappingURL=seedSimpleFoodDatabase.js.map