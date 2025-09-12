import pool from '../utils/database';
import { CustomError } from '../middleware/errorHandler';

export interface DietChart {
  id: string;
  patient_id: string;
  name: string;
  description?: string;
  start_date: string;
  end_date: string;
  total_daily_calories: number;
  total_daily_protein: number;
  total_daily_carbs: number;
  total_daily_fat: number;
  dosha_balance_score: number;
  doctor_notes?: string;
  doctor_id: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface DietMeal {
  id: string;
  diet_chart_id: string;
  meal_type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  meal_time: string;
  recipe_id?: string;
  foods: DietMealFood[];
}

export interface DietMealFood {
  id: string;
  diet_meal_id: string;
  food_id: string;
  quantity: number;
  unit: string;
  food_name?: string;
  calories_per_100g?: number;
  protein_per_100g?: number;
  carbs_per_100g?: number;
  fat_per_100g?: number;
}

export interface CreateDietChartData {
  patient_id: string;
  name: string;
  description?: string;
  start_date: string;
  end_date: string;
  doctor_notes?: string;
  meals: {
    meal_type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
    meal_time: string;
    foods: {
      food_id: string;
      quantity: number;
      unit: string;
    }[];
  }[];
}

export class DietChartModel {
  static async findAll(doctorId: string, filters: {
    page?: number;
    limit?: number;
    patient_id?: string;
    is_active?: boolean;
  } = {}): Promise<{ dietCharts: DietChart[]; total: number }> {
    const page = filters.page || 1;
    const limit = filters.limit || 20;
    const offset = (page - 1) * limit;

    let whereConditions = ['dc.doctor_id = $1'];
    let queryParams: any[] = [doctorId];
    let paramIndex = 2;

    if (filters.patient_id) {
      whereConditions.push(`dc.patient_id = $${paramIndex}`);
      queryParams.push(filters.patient_id);
      paramIndex++;
    }

    if (filters.is_active !== undefined) {
      whereConditions.push(`dc.is_active = $${paramIndex}`);
      queryParams.push(filters.is_active);
      paramIndex++;
    }

    const whereClause = whereConditions.join(' AND ');

    // Get total count
    const countQuery = `
      SELECT COUNT(*) as total
      FROM diet_charts dc
      WHERE ${whereClause}
    `;
    const countResult = await pool.query(countQuery, queryParams);
    const total = parseInt(countResult.rows[0].total);

    // Get diet charts with patient info
    const query = `
      SELECT 
        dc.*,
        p.name as patient_name,
        p.age as patient_age,
        p.dosha_type as patient_dosha
      FROM diet_charts dc
      JOIN patients p ON dc.patient_id = p.id
      WHERE ${whereClause}
      ORDER BY dc.created_at DESC
      LIMIT $${paramIndex} OFFSET $${paramIndex + 1}
    `;

    queryParams.push(limit, offset);
    const result = await pool.query(query, queryParams);

    return {
      dietCharts: result.rows,
      total
    };
  }

  static async findById(id: string, doctorId: string): Promise<DietChart | null> {
    const query = `
      SELECT 
        dc.*,
        p.name as patient_name,
        p.age as patient_age,
        p.dosha_type as patient_dosha
      FROM diet_charts dc
      JOIN patients p ON dc.patient_id = p.id
      WHERE dc.id = $1 AND dc.doctor_id = $2
    `;

    const result = await pool.query(query, [id, doctorId]);
    return result.rows[0] || null;
  }

  static async findWithMeals(id: string, doctorId: string): Promise<DietChart & { meals: DietMeal[] } | null> {
    const dietChart = await this.findById(id, doctorId);
    if (!dietChart) return null;

    // Get meals with foods
    const mealsQuery = `
      SELECT 
        dm.*,
        dmf.id as food_item_id,
        dmf.food_id,
        dmf.quantity,
        dmf.unit,
        f.name as food_name,
        f.calories_per_100g,
        f.protein_per_100g,
        f.carbs_per_100g,
        f.fat_per_100g
      FROM diet_meals dm
      LEFT JOIN diet_meal_foods dmf ON dm.id = dmf.diet_meal_id
      LEFT JOIN foods f ON dmf.food_id = f.id
      WHERE dm.diet_chart_id = $1
      ORDER BY dm.meal_time, f.name
    `;

    const mealsResult = await pool.query(mealsQuery, [id]);
    
    // Group foods by meal
    const mealsMap = new Map<string, DietMeal>();
    
    mealsResult.rows.forEach(row => {
      if (!mealsMap.has(row.id)) {
        mealsMap.set(row.id, {
          id: row.id,
          diet_chart_id: row.diet_chart_id,
          meal_type: row.meal_type,
          meal_time: row.meal_time,
          recipe_id: row.recipe_id,
          foods: []
        });
      }

      if (row.food_item_id) {
        mealsMap.get(row.id)!.foods.push({
          id: row.food_item_id,
          diet_meal_id: row.id,
          food_id: row.food_id,
          quantity: parseFloat(row.quantity),
          unit: row.unit,
          food_name: row.food_name,
          calories_per_100g: parseFloat(row.calories_per_100g),
          protein_per_100g: parseFloat(row.protein_per_100g),
          carbs_per_100g: parseFloat(row.carbs_per_100g),
          fat_per_100g: parseFloat(row.fat_per_100g)
        });
      }
    });

    return {
      ...dietChart,
      meals: Array.from(mealsMap.values())
    };
  }

  static async create(data: CreateDietChartData, doctorId: string): Promise<DietChart> {
    const client = await pool.connect();
    
    try {
      await client.query('BEGIN');

      // Calculate nutritional totals
      let totalCalories = 0;
      let totalProtein = 0;
      let totalCarbs = 0;
      let totalFat = 0;

      // Create diet chart
      const dietChartQuery = `
        INSERT INTO diet_charts (
          patient_id, name, description, start_date, end_date,
          total_daily_calories, total_daily_protein, total_daily_carbs, total_daily_fat,
          doctor_notes, doctor_id
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
        RETURNING *
      `;

      const dietChartResult = await client.query(dietChartQuery, [
        data.patient_id,
        data.name,
        data.description,
        data.start_date,
        data.end_date,
        totalCalories,
        totalProtein,
        totalCarbs,
        totalFat,
        data.doctor_notes,
        doctorId
      ]);

      const dietChart = dietChartResult.rows[0];

      // Create meals and calculate nutrition
      for (const meal of data.meals) {
        const mealQuery = `
          INSERT INTO diet_meals (diet_chart_id, meal_type, meal_time)
          VALUES ($1, $2, $3)
          RETURNING id
        `;

        const mealResult = await client.query(mealQuery, [
          dietChart.id,
          meal.meal_type,
          meal.meal_time
        ]);

        const mealId = mealResult.rows[0].id;

        // Add foods to meal
        for (const food of meal.foods) {
          const foodQuery = `
            INSERT INTO diet_meal_foods (diet_meal_id, food_id, quantity, unit)
            VALUES ($1, $2, $3, $4)
          `;

          await client.query(foodQuery, [
            mealId,
            food.food_id,
            food.quantity,
            food.unit
          ]);

          // Get food nutrition and calculate contribution
          const nutritionQuery = `
            SELECT calories_per_100g, protein_per_100g, carbs_per_100g, fat_per_100g
            FROM foods WHERE id = $1
          `;
          const nutritionResult = await client.query(nutritionQuery, [food.food_id]);
          
          if (nutritionResult.rows.length > 0) {
            const nutrition = nutritionResult.rows[0];
            const multiplier = food.quantity / 100; // Assuming quantity is in grams
            
            totalCalories += parseFloat(nutrition.calories_per_100g) * multiplier;
            totalProtein += parseFloat(nutrition.protein_per_100g) * multiplier;
            totalCarbs += parseFloat(nutrition.carbs_per_100g) * multiplier;
            totalFat += parseFloat(nutrition.fat_per_100g) * multiplier;
          }
        }
      }

      // Update diet chart with calculated totals
      const updateQuery = `
        UPDATE diet_charts 
        SET total_daily_calories = $1, total_daily_protein = $2, 
            total_daily_carbs = $3, total_daily_fat = $4
        WHERE id = $5
        RETURNING *
      `;

      const updatedResult = await client.query(updateQuery, [
        totalCalories,
        totalProtein,
        totalCarbs,
        totalFat,
        dietChart.id
      ]);

      await client.query('COMMIT');
      return updatedResult.rows[0];

    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }

  static async update(id: string, data: Partial<CreateDietChartData>, doctorId: string): Promise<DietChart | null> {
    const client = await pool.connect();
    
    try {
      await client.query('BEGIN');

      // Check if diet chart exists and belongs to doctor
      const existingChart = await this.findById(id, doctorId);
      if (!existingChart) {
        throw new CustomError('Diet chart not found', 404);
      }

      // Update diet chart basic info
      const updateFields: string[] = [];
      const updateValues: any[] = [];
      let paramIndex = 1;

      if (data.name !== undefined) {
        updateFields.push(`name = $${paramIndex}`);
        updateValues.push(data.name);
        paramIndex++;
      }

      if (data.description !== undefined) {
        updateFields.push(`description = $${paramIndex}`);
        updateValues.push(data.description);
        paramIndex++;
      }

      if (data.start_date !== undefined) {
        updateFields.push(`start_date = $${paramIndex}`);
        updateValues.push(data.start_date);
        paramIndex++;
      }

      if (data.end_date !== undefined) {
        updateFields.push(`end_date = $${paramIndex}`);
        updateValues.push(data.end_date);
        paramIndex++;
      }

      if (data.doctor_notes !== undefined) {
        updateFields.push(`doctor_notes = $${paramIndex}`);
        updateValues.push(data.doctor_notes);
        paramIndex++;
      }

      if (updateFields.length > 0) {
        updateFields.push(`updated_at = CURRENT_TIMESTAMP`);
        updateValues.push(id);

        const updateQuery = `
          UPDATE diet_charts 
          SET ${updateFields.join(', ')}
          WHERE id = $${paramIndex} AND doctor_id = $${paramIndex + 1}
          RETURNING *
        `;
        updateValues.push(doctorId);

        const result = await client.query(updateQuery, updateValues);
        
        await client.query('COMMIT');
        return result.rows[0];
      }

      await client.query('COMMIT');
      return existingChart;

    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }

  static async delete(id: string, doctorId: string): Promise<boolean> {
    const query = `
      DELETE FROM diet_charts 
      WHERE id = $1 AND doctor_id = $2
      RETURNING id
    `;

    const result = await pool.query(query, [id, doctorId]);
    return result.rows.length > 0;
  }

  static async setActive(id: string, isActive: boolean, doctorId: string): Promise<boolean> {
    const query = `
      UPDATE diet_charts 
      SET is_active = $1, updated_at = CURRENT_TIMESTAMP
      WHERE id = $2 AND doctor_id = $3
      RETURNING id
    `;

    const result = await pool.query(query, [isActive, id, doctorId]);
    return result.rows.length > 0;
  }
}
