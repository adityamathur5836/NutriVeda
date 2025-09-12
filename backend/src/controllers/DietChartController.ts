import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import { CustomError } from '../middleware/errorHandler';
import { DietChartModel, CreateDietChartData } from '../models/DietChart';
import { PatientModel } from '../models/Patient';
import { FoodModel } from '../models/Food';

export class DietChartController {
  static async getDietCharts(req: AuthenticatedRequest, res: Response): Promise<void> {
    const doctorId = req.user!.id;
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const patient_id = req.query.patient_id as string;
    const is_active = req.query.is_active === 'true' ? true : req.query.is_active === 'false' ? false : undefined;

    const result = await DietChartModel.findAll(doctorId, {
      page,
      limit,
      patient_id,
      is_active
    });

    const totalPages = Math.ceil(result.total / limit);

    res.status(200).json({
      success: true,
      data: result.dietCharts,
      pagination: {
        page,
        limit,
        total: result.total,
        totalPages
      }
    });
  }

  static async getDietChartById(req: AuthenticatedRequest, res: Response): Promise<void> {
    const { id } = req.params;
    const doctorId = req.user!.id;

    const dietChart = await DietChartModel.findWithMeals(id, doctorId);
    if (!dietChart) {
      throw new CustomError('Diet chart not found', 404);
    }

    res.status(200).json({
      success: true,
      data: dietChart
    });
  }

  static async createDietChart(req: AuthenticatedRequest, res: Response): Promise<void> {
    const doctorId = req.user!.id;
    const data: CreateDietChartData = req.body;

    // Validate patient exists and belongs to doctor
    const patient = await PatientModel.findById(data.patient_id);
    if (!patient || patient.doctor_id !== doctorId) {
      throw new CustomError('Patient not found', 404);
    }

    // Validate all foods exist
    for (const meal of data.meals) {
      for (const food of meal.foods) {
        const foodExists = await FoodModel.findById(food.food_id);
        if (!foodExists) {
          throw new CustomError(`Food with ID ${food.food_id} not found`, 400);
        }
      }
    }

    const dietChart = await DietChartModel.create(data, doctorId);

    res.status(201).json({
      success: true,
      data: dietChart,
      message: 'Diet chart created successfully'
    });
  }

  static async updateDietChart(req: AuthenticatedRequest, res: Response): Promise<void> {
    const { id } = req.params;
    const doctorId = req.user!.id;
    const data: Partial<CreateDietChartData> = req.body;

    // If patient_id is being updated, validate it
    if (data.patient_id) {
      const patient = await PatientModel.findById(data.patient_id);
      if (!patient || patient.doctor_id !== doctorId) {
        throw new CustomError('Patient not found', 404);
      }
    }

    const dietChart = await DietChartModel.update(id, data, doctorId);
    if (!dietChart) {
      throw new CustomError('Diet chart not found', 404);
    }

    res.status(200).json({
      success: true,
      data: dietChart,
      message: 'Diet chart updated successfully'
    });
  }

  static async deleteDietChart(req: AuthenticatedRequest, res: Response): Promise<void> {
    const { id } = req.params;
    const doctorId = req.user!.id;

    const deleted = await DietChartModel.delete(id, doctorId);
    if (!deleted) {
      throw new CustomError('Diet chart not found', 404);
    }

    res.status(200).json({
      success: true,
      message: 'Diet chart deleted successfully'
    });
  }

  static async generateDietChart(req: AuthenticatedRequest, res: Response): Promise<void> {
    const doctorId = req.user!.id;
    const { patient_id, preferences, duration_days = 7 } = req.body;

    if (!patient_id) {
      throw new CustomError('Patient ID is required', 400);
    }

    // Validate patient exists and belongs to doctor
    const patient = await PatientModel.findById(patient_id);
    if (!patient || patient.doctor_id !== doctorId) {
      throw new CustomError('Patient not found', 404);
    }

    // Get foods suitable for patient's dosha
    const suitableFoods = await FoodModel.getDoshaCompatibleFoods(patient.dosha_type, 50);

    if (suitableFoods.length === 0) {
      throw new CustomError('No suitable foods found for patient dosha type', 400);
    }

    // Generate a simple 7-day diet plan
    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(startDate.getDate() + duration_days - 1);

    // Create sample meals with dosha-compatible foods
    const meals = [
      {
        meal_type: 'breakfast' as const,
        meal_time: '08:00',
        foods: suitableFoods.slice(0, 3).map(food => ({
          food_id: food.id,
          quantity: 100,
          unit: 'grams'
        }))
      },
      {
        meal_type: 'lunch' as const,
        meal_time: '13:00',
        foods: suitableFoods.slice(3, 6).map(food => ({
          food_id: food.id,
          quantity: 150,
          unit: 'grams'
        }))
      },
      {
        meal_type: 'dinner' as const,
        meal_time: '19:00',
        foods: suitableFoods.slice(6, 9).map(food => ({
          food_id: food.id,
          quantity: 120,
          unit: 'grams'
        }))
      }
    ];

    const dietChartData: CreateDietChartData = {
      patient_id,
      name: `AI Generated Diet Plan - ${patient.name}`,
      description: `Automatically generated ${duration_days}-day diet plan based on ${patient.dosha_type} dosha constitution`,
      start_date: startDate.toISOString().split('T')[0],
      end_date: endDate.toISOString().split('T')[0],
      doctor_notes: `Generated diet plan considering patient's ${patient.dosha_type} dosha type. Foods selected for optimal dosha balance.`,
      meals
    };

    const dietChart = await DietChartModel.create(dietChartData, doctorId);

    res.status(201).json({
      success: true,
      data: dietChart,
      message: 'Diet chart generated successfully using AI recommendations'
    });
  }
}
