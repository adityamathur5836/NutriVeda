-- Create recipes table
CREATE TABLE IF NOT EXISTS recipes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    instructions TEXT[] NOT NULL, -- Array of instruction steps
    prep_time INTEGER NOT NULL CHECK (prep_time >= 0), -- in minutes
    cook_time INTEGER NOT NULL CHECK (cook_time >= 0), -- in minutes
    servings INTEGER NOT NULL CHECK (servings > 0),
    
    -- Calculated nutritional totals
    total_calories DECIMAL(10,2) DEFAULT 0,
    total_protein DECIMAL(10,2) DEFAULT 0,
    total_carbs DECIMAL(10,2) DEFAULT 0,
    total_fat DECIMAL(10,2) DEFAULT 0,
    total_fiber DECIMAL(10,2) DEFAULT 0,
    
    -- Dosha compatibility scores (1-10)
    dosha_compatibility JSONB DEFAULT '{
        "vata": 5,
        "pitta": 5,
        "kapha": 5
    }',
    
    meal_type VARCHAR(20) NOT NULL CHECK (meal_type IN ('breakfast', 'lunch', 'dinner', 'snack')),
    doctor_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create recipe_ingredients junction table
CREATE TABLE IF NOT EXISTS recipe_ingredients (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    recipe_id UUID NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
    food_id UUID NOT NULL REFERENCES foods(id) ON DELETE CASCADE,
    quantity DECIMAL(10,2) NOT NULL CHECK (quantity > 0),
    unit VARCHAR(50) NOT NULL,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    UNIQUE(recipe_id, food_id)
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_recipes_doctor_id ON recipes(doctor_id);
CREATE INDEX IF NOT EXISTS idx_recipes_meal_type ON recipes(meal_type);
CREATE INDEX IF NOT EXISTS idx_recipes_name ON recipes USING gin(to_tsvector('english', name));
CREATE INDEX IF NOT EXISTS idx_recipe_ingredients_recipe_id ON recipe_ingredients(recipe_id);
CREATE INDEX IF NOT EXISTS idx_recipe_ingredients_food_id ON recipe_ingredients(food_id);

-- Create triggers to update updated_at timestamp
CREATE TRIGGER update_recipes_updated_at 
    BEFORE UPDATE ON recipes 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Add constraint for dosha compatibility scores
ALTER TABLE recipes ADD CONSTRAINT check_dosha_compatibility_scores
CHECK (
    dosha_compatibility ? 'vata' AND 
    dosha_compatibility ? 'pitta' AND 
    dosha_compatibility ? 'kapha' AND
    (dosha_compatibility->>'vata')::INTEGER BETWEEN 1 AND 10 AND
    (dosha_compatibility->>'pitta')::INTEGER BETWEEN 1 AND 10 AND
    (dosha_compatibility->>'kapha')::INTEGER BETWEEN 1 AND 10
);
