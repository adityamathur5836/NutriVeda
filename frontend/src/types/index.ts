// User and Authentication Types
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'doctor' | 'admin';
  created_at: string;
  updated_at: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
  role?: 'doctor' | 'admin';
}

export interface AuthResponse {
  success: boolean;
  token: string;
  user: User;
}

// Patient Types
export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  weight: number; // in kg
  height: number; // in cm
  dosha_type: 'vata' | 'pitta' | 'kapha' | 'vata-pitta' | 'pitta-kapha' | 'vata-kapha' | 'tridosha';
  lifestyle_habits: string[];
  digestion_patterns: string;
  health_goals: string[];
  medical_conditions: string[];
  allergies: string[];
  doctor_id: string;
  created_at: string;
  updated_at: string;
}

export interface PatientCreateRequest {
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  weight: number;
  height: number;
  dosha_type: string;
  lifestyle_habits: string[];
  digestion_patterns: string;
  health_goals: string[];
  medical_conditions?: string[];
  allergies?: string[];
}

// Food Types
export interface Food {
  id: string;
  name: string;
  category: string;
  calories_per_100g: number;
  protein_per_100g: number;
  carbs_per_100g: number;
  fat_per_100g: number;
  fiber_per_100g: number;
  vitamins: Record<string, number>;
  minerals: Record<string, number>;
  rasa: ('sweet' | 'sour' | 'salty' | 'bitter' | 'pungent' | 'astringent')[];
  virya: 'heating' | 'cooling';
  vipaka: 'sweet' | 'sour' | 'pungent';
  dosha_effects: {
    vata: 'increase' | 'decrease' | 'neutral';
    pitta: 'increase' | 'decrease' | 'neutral';
    kapha: 'increase' | 'decrease' | 'neutral';
  };
  seasonal_suitability: string[];
  preparation_methods: string[];
  created_at: string;
  updated_at: string;
}

export interface FoodSearchQuery {
  search?: string;
  category?: string;
  rasa?: string[];
  virya?: 'heating' | 'cooling';
  dosha_compatibility?: 'vata' | 'pitta' | 'kapha';
  page?: number;
  limit?: number;
}

// Recipe Types
export interface Recipe {
  id: string;
  name: string;
  description: string;
  ingredients: RecipeIngredient[];
  instructions: string[];
  prep_time: number; // in minutes
  cook_time: number; // in minutes
  servings: number;
  total_calories: number;
  total_protein: number;
  total_carbs: number;
  total_fat: number;
  total_fiber: number;
  dosha_compatibility: {
    vata: number; // score 1-10
    pitta: number;
    kapha: number;
  };
  meal_type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  doctor_id: string;
  created_at: string;
  updated_at: string;
}

export interface RecipeIngredient {
  food_id: string;
  quantity: number;
  unit: string;
  food?: Food;
}

export interface RecipeCreateRequest {
  name: string;
  description: string;
  ingredients: RecipeIngredient[];
  instructions: string[];
  prep_time: number;
  cook_time: number;
  servings: number;
  meal_type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
}

// Diet Chart Types
export interface DietChart {
  id: string;
  patient_id: string;
  name: string;
  description: string;
  start_date: string;
  end_date: string;
  meals: DietMeal[];
  total_daily_calories: number;
  total_daily_protein: number;
  total_daily_carbs: number;
  total_daily_fat: number;
  dosha_balance_score: number;
  doctor_notes: string;
  doctor_id: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface DietMeal {
  meal_type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  time: string;
  recipe_id?: string;
  custom_foods: DietFood[];
  recipe?: Recipe;
}

export interface DietFood {
  food_id: string;
  quantity: number;
  unit: string;
  food?: Food;
}

export interface DietChartCreateRequest {
  patient_id: string;
  name: string;
  description: string;
  start_date: string;
  end_date: string;
  meals: DietMeal[];
  doctor_notes?: string;
}

// Report Types
export interface PatientReport {
  id: string;
  patient_id: string;
  report_type: 'progress' | 'diet_analysis' | 'dosha_assessment';
  data: Record<string, any>;
  generated_at: string;
  doctor_id: string;
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    message: string;
    details?: any;
  };
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  timestamp: string;
}

// Form Types
export interface FormError {
  field: string;
  message: string;
}

// UI Component Types
export interface SelectOption {
  value: string;
  label: string;
}

export interface TableColumn {
  key: string;
  label: string;
  sortable?: boolean;
  render?: (value: any, row: any) => React.ReactNode;
}

// Dashboard Types
export interface DashboardStats {
  total_patients: number;
  vata_patients: number;
  pitta_patients: number;
  kapha_patients: number;
  new_patients_last_30_days: number;
  average_age: number;
  average_weight: number;
}
