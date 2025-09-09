-- Create patients table
CREATE TABLE IF NOT EXISTS patients (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    age INTEGER NOT NULL CHECK (age > 0 AND age < 150),
    gender VARCHAR(20) NOT NULL CHECK (gender IN ('male', 'female', 'other')),
    weight DECIMAL(5,2) NOT NULL CHECK (weight > 0), -- in kg
    height DECIMAL(5,2) NOT NULL CHECK (height > 0), -- in cm
    dosha_type VARCHAR(50) NOT NULL CHECK (dosha_type IN ('vata', 'pitta', 'kapha', 'vata-pitta', 'pitta-kapha', 'vata-kapha', 'tridosha')),
    lifestyle_habits TEXT[], -- Array of lifestyle habits
    digestion_patterns TEXT,
    health_goals TEXT[], -- Array of health goals
    medical_conditions TEXT[] DEFAULT '{}', -- Array of medical conditions
    allergies TEXT[] DEFAULT '{}', -- Array of allergies
    doctor_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_patients_doctor_id ON patients(doctor_id);
CREATE INDEX IF NOT EXISTS idx_patients_dosha_type ON patients(dosha_type);
CREATE INDEX IF NOT EXISTS idx_patients_name ON patients(name);

-- Create trigger to update updated_at timestamp
CREATE TRIGGER update_patients_updated_at 
    BEFORE UPDATE ON patients 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();
