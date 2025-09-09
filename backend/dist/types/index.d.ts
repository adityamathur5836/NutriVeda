export interface User {
    id: string;
    email: string;
    password: string;
    name: string;
    role: 'doctor' | 'admin';
    created_at: Date;
    updated_at: Date;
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
    user: Omit<User, 'password'>;
}
export interface Patient {
    id: string;
    name: string;
    age: number;
    gender: 'male' | 'female' | 'other';
    weight: number;
    height: number;
    dosha_type: 'vata' | 'pitta' | 'kapha' | 'vata-pitta' | 'pitta-kapha' | 'vata-kapha' | 'tridosha';
    lifestyle_habits: string[];
    digestion_patterns: string;
    health_goals: string[];
    medical_conditions: string[];
    allergies: string[];
    doctor_id: string;
    created_at: Date;
    updated_at: Date;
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
    created_at: Date;
    updated_at: Date;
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
export interface Recipe {
    id: string;
    name: string;
    description: string;
    ingredients: RecipeIngredient[];
    instructions: string[];
    prep_time: number;
    cook_time: number;
    servings: number;
    total_calories: number;
    total_protein: number;
    total_carbs: number;
    total_fat: number;
    total_fiber: number;
    dosha_compatibility: {
        vata: number;
        pitta: number;
        kapha: number;
    };
    meal_type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
    doctor_id: string;
    created_at: Date;
    updated_at: Date;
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
export interface DietChart {
    id: string;
    patient_id: string;
    name: string;
    description: string;
    start_date: Date;
    end_date: Date;
    meals: DietMeal[];
    total_daily_calories: number;
    total_daily_protein: number;
    total_daily_carbs: number;
    total_daily_fat: number;
    dosha_balance_score: number;
    doctor_notes: string;
    doctor_id: string;
    is_active: boolean;
    created_at: Date;
    updated_at: Date;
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
export interface PatientReport {
    id: string;
    patient_id: string;
    report_type: 'progress' | 'diet_analysis' | 'dosha_assessment';
    data: Record<string, any>;
    generated_at: Date;
    doctor_id: string;
}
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
//# sourceMappingURL=index.d.ts.map