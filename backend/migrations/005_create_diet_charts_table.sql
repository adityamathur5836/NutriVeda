-- Create diet_charts table
CREATE TABLE IF NOT EXISTS diet_charts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    patient_id UUID NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    
    -- Daily nutritional totals
    total_daily_calories DECIMAL(10,2) DEFAULT 0,
    total_daily_protein DECIMAL(10,2) DEFAULT 0,
    total_daily_carbs DECIMAL(10,2) DEFAULT 0,
    total_daily_fat DECIMAL(10,2) DEFAULT 0,
    
    dosha_balance_score DECIMAL(3,1) DEFAULT 5.0 CHECK (dosha_balance_score BETWEEN 1.0 AND 10.0),
    doctor_notes TEXT,
    doctor_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    is_active BOOLEAN DEFAULT true,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    CHECK (end_date >= start_date)
);

-- Create diet_meals table to store meal plans
CREATE TABLE IF NOT EXISTS diet_meals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    diet_chart_id UUID NOT NULL REFERENCES diet_charts(id) ON DELETE CASCADE,
    meal_type VARCHAR(20) NOT NULL CHECK (meal_type IN ('breakfast', 'lunch', 'dinner', 'snack')),
    meal_time TIME NOT NULL,
    recipe_id UUID REFERENCES recipes(id) ON DELETE SET NULL,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create diet_meal_foods table for custom foods in meals (when not using recipes)
CREATE TABLE IF NOT EXISTS diet_meal_foods (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    diet_meal_id UUID NOT NULL REFERENCES diet_meals(id) ON DELETE CASCADE,
    food_id UUID NOT NULL REFERENCES foods(id) ON DELETE CASCADE,
    quantity DECIMAL(10,2) NOT NULL CHECK (quantity > 0),
    unit VARCHAR(50) NOT NULL,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_diet_charts_patient_id ON diet_charts(patient_id);
CREATE INDEX IF NOT EXISTS idx_diet_charts_doctor_id ON diet_charts(doctor_id);
CREATE INDEX IF NOT EXISTS idx_diet_charts_dates ON diet_charts(start_date, end_date);
CREATE INDEX IF NOT EXISTS idx_diet_charts_active ON diet_charts(is_active);

CREATE INDEX IF NOT EXISTS idx_diet_meals_chart_id ON diet_meals(diet_chart_id);
CREATE INDEX IF NOT EXISTS idx_diet_meals_type ON diet_meals(meal_type);
CREATE INDEX IF NOT EXISTS idx_diet_meals_recipe_id ON diet_meals(recipe_id);

CREATE INDEX IF NOT EXISTS idx_diet_meal_foods_meal_id ON diet_meal_foods(diet_meal_id);
CREATE INDEX IF NOT EXISTS idx_diet_meal_foods_food_id ON diet_meal_foods(food_id);

-- Create triggers to update updated_at timestamp
CREATE TRIGGER update_diet_charts_updated_at 
    BEFORE UPDATE ON diet_charts 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();
