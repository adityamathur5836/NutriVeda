-- Create foods table with nutritional and Ayurvedic properties
CREATE TABLE IF NOT EXISTS foods (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    
    -- Nutritional information per 100g
    calories_per_100g DECIMAL(8,2) NOT NULL CHECK (calories_per_100g >= 0),
    protein_per_100g DECIMAL(8,2) NOT NULL CHECK (protein_per_100g >= 0),
    carbs_per_100g DECIMAL(8,2) NOT NULL CHECK (carbs_per_100g >= 0),
    fat_per_100g DECIMAL(8,2) NOT NULL CHECK (fat_per_100g >= 0),
    fiber_per_100g DECIMAL(8,2) NOT NULL CHECK (fiber_per_100g >= 0),
    
    -- Vitamins and minerals as JSON
    vitamins JSONB DEFAULT '{}',
    minerals JSONB DEFAULT '{}',
    
    -- Ayurvedic properties
    rasa TEXT[] NOT NULL, -- Array of tastes: sweet, sour, salty, bitter, pungent, astringent
    virya VARCHAR(20) NOT NULL CHECK (virya IN ('heating', 'cooling')),
    vipaka VARCHAR(20) NOT NULL CHECK (vipaka IN ('sweet', 'sour', 'pungent')),
    
    -- Dosha effects as JSON
    dosha_effects JSONB NOT NULL DEFAULT '{
        "vata": "neutral",
        "pitta": "neutral", 
        "kapha": "neutral"
    }',
    
    seasonal_suitability TEXT[] DEFAULT '{}', -- Array of seasons
    preparation_methods TEXT[] DEFAULT '{}', -- Array of preparation methods
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better search performance
CREATE INDEX IF NOT EXISTS idx_foods_name ON foods USING gin(to_tsvector('english', name));
CREATE INDEX IF NOT EXISTS idx_foods_category ON foods(category);
CREATE INDEX IF NOT EXISTS idx_foods_rasa ON foods USING gin(rasa);
CREATE INDEX IF NOT EXISTS idx_foods_virya ON foods(virya);
CREATE INDEX IF NOT EXISTS idx_foods_dosha_effects ON foods USING gin(dosha_effects);

-- Create trigger to update updated_at timestamp
CREATE TRIGGER update_foods_updated_at 
    BEFORE UPDATE ON foods 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Add constraint to ensure rasa contains valid values
ALTER TABLE foods ADD CONSTRAINT check_rasa_values 
CHECK (rasa <@ ARRAY['sweet', 'sour', 'salty', 'bitter', 'pungent', 'astringent']);

-- Add constraint to ensure dosha_effects has valid structure
ALTER TABLE foods ADD CONSTRAINT check_dosha_effects_structure
CHECK (
    dosha_effects ? 'vata' AND 
    dosha_effects ? 'pitta' AND 
    dosha_effects ? 'kapha' AND
    dosha_effects->>'vata' IN ('increase', 'decrease', 'neutral') AND
    dosha_effects->>'pitta' IN ('increase', 'decrease', 'neutral') AND
    dosha_effects->>'kapha' IN ('increase', 'decrease', 'neutral')
);
