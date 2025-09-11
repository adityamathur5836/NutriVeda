import { query } from '../utils/database';
import { Food, FoodSearchQuery } from '@/types';

export class FoodModel {
  static async findById(id: string): Promise<Food | null> {
    const result = await query(
      'SELECT * FROM foods WHERE id = $1',
      [id]
    );
    
    return result.rows[0] || null;
  }

  static async findByIds(ids: string[]): Promise<Food[]> {
    if (ids.length === 0) return [];
    
    const placeholders = ids.map((_, index) => `$${index + 1}`).join(',');
    const result = await query(
      `SELECT * FROM foods WHERE id IN (${placeholders})`,
      ids
    );
    
    return result.rows;
  }

  static async search(searchQuery: FoodSearchQuery): Promise<{ foods: Food[], total: number }> {
    const {
      search,
      category,
      rasa,
      virya,
      dosha_compatibility,
      page = 1,
      limit = 20
    } = searchQuery;
    
    const offset = (page - 1) * limit;
    
    let whereClause = 'WHERE 1=1';
    let params: any[] = [];
    let paramIndex = 1;
    
    if (search) {
      whereClause += ` AND (name ILIKE $${paramIndex} OR category ILIKE $${paramIndex})`;
      params.push(`%${search}%`);
      paramIndex++;
    }
    
    if (category) {
      whereClause += ` AND category = $${paramIndex}`;
      params.push(category);
      paramIndex++;
    }
    
    if (rasa && rasa.length > 0) {
      whereClause += ` AND rasa && $${paramIndex}`;
      params.push(rasa);
      paramIndex++;
    }
    
    if (virya) {
      whereClause += ` AND virya = $${paramIndex}`;
      params.push(virya);
      paramIndex++;
    }
    
    if (dosha_compatibility) {
      whereClause += ` AND dosha_effects->>'${dosha_compatibility}' = 'decrease'`;
    }
    
    const [foodsResult, countResult] = await Promise.all([
      query(
        `SELECT * FROM foods 
         ${whereClause}
         ORDER BY name 
         LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`,
        [...params, limit, offset]
      ),
      query(
        `SELECT COUNT(*) FROM foods ${whereClause}`,
        params
      )
    ]);
    
    return {
      foods: foodsResult.rows,
      total: parseInt(countResult.rows[0].count)
    };
  }

  static async getCategories(): Promise<string[]> {
    const result = await query(
      'SELECT DISTINCT category FROM foods ORDER BY category'
    );
    
    return result.rows.map((row: any) => row.category);
  }

  static async create(foodData: Omit<Food, 'id' | 'created_at' | 'updated_at'>): Promise<Food> {
    const {
      name,
      category,
      calories_per_100g,
      protein_per_100g,
      carbs_per_100g,
      fat_per_100g,
      fiber_per_100g,
      vitamins,
      minerals,
      rasa,
      virya,
      vipaka,
      dosha_effects,
      seasonal_suitability,
      preparation_methods
    } = foodData;
    
    const result = await query(
      `INSERT INTO foods (
        name, category, calories_per_100g, protein_per_100g, carbs_per_100g,
        fat_per_100g, fiber_per_100g, vitamins, minerals, rasa, virya, vipaka,
        dosha_effects, seasonal_suitability, preparation_methods
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)
      RETURNING *`,
      [
        name, category, calories_per_100g, protein_per_100g, carbs_per_100g,
        fat_per_100g, fiber_per_100g, JSON.stringify(vitamins), JSON.stringify(minerals),
        rasa, virya, vipaka, JSON.stringify(dosha_effects),
        seasonal_suitability, preparation_methods
      ]
    );
    
    return result.rows[0];
  }

  static async updateById(id: string, updates: Partial<Food>): Promise<Food | null> {
    const allowedFields = [
      'name', 'category', 'calories_per_100g', 'protein_per_100g', 'carbs_per_100g',
      'fat_per_100g', 'fiber_per_100g', 'vitamins', 'minerals', 'rasa', 'virya',
      'vipaka', 'dosha_effects', 'seasonal_suitability', 'preparation_methods'
    ];
    
    const updateFields = Object.keys(updates)
      .filter(key => allowedFields.includes(key))
      .map((key, index) => {
        if (['vitamins', 'minerals', 'dosha_effects'].includes(key)) {
          return `${key} = $${index + 2}::jsonb`;
        }
        return `${key} = $${index + 2}`;
      })
      .join(', ');
    
    if (!updateFields) {
      throw new Error('No valid fields to update');
    }
    
    const values = [
      id,
      ...Object.keys(updates)
        .filter(key => allowedFields.includes(key))
        .map(key => {
          const value = updates[key as keyof Food];
          if (['vitamins', 'minerals', 'dosha_effects'].includes(key)) {
            return JSON.stringify(value);
          }
          return value;
        })
    ];
    
    const result = await query(
      `UPDATE foods 
       SET ${updateFields}, updated_at = CURRENT_TIMESTAMP 
       WHERE id = $1 
       RETURNING *`,
      values
    );
    
    return result.rows[0] || null;
  }

  static async deleteById(id: string): Promise<boolean> {
    const result = await query(
      'DELETE FROM foods WHERE id = $1',
      [id]
    );
    
    return result.rowCount > 0;
  }

  static async getDoshaCompatibleFoods(doshaType: string, limit: number = 20): Promise<Food[]> {
    const result = await query(
      `SELECT * FROM foods 
       WHERE dosha_effects->>'${doshaType}' = 'decrease' 
       ORDER BY name 
       LIMIT $1`,
      [limit]
    );
    
    return result.rows;
  }

  static async calculateNutrition(foodId: string, quantity: number, unit: string): Promise<any> {
    const food = await this.findById(foodId);
    if (!food) {
      throw new Error('Food not found');
    }
    
    // Convert quantity to grams (basic conversion)
    let quantityInGrams = quantity;
    switch (unit.toLowerCase()) {
      case 'kg':
        quantityInGrams = quantity * 1000;
        break;
      case 'cup':
        quantityInGrams = quantity * 240; // Approximate
        break;
      case 'tbsp':
        quantityInGrams = quantity * 15;
        break;
      case 'tsp':
        quantityInGrams = quantity * 5;
        break;
      // Add more unit conversions as needed
    }
    
    const factor = quantityInGrams / 100; // Per 100g basis
    
    return {
      calories: food.calories_per_100g * factor,
      protein: food.protein_per_100g * factor,
      carbs: food.carbs_per_100g * factor,
      fat: food.fat_per_100g * factor,
      fiber: food.fiber_per_100g * factor
    };
  }
}
