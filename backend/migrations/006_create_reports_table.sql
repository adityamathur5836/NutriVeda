-- Create reports table for patient progress tracking
CREATE TABLE IF NOT EXISTS reports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    patient_id UUID NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
    report_type VARCHAR(50) NOT NULL CHECK (report_type IN ('progress', 'diet_analysis', 'dosha_assessment')),
    data JSONB NOT NULL DEFAULT '{}',
    generated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    doctor_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE
);

-- Create patient_progress table for tracking weight and health metrics
CREATE TABLE IF NOT EXISTS patient_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    patient_id UUID NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
    weight DECIMAL(5,2) CHECK (weight > 0), -- in kg
    bmi DECIMAL(4,1), -- calculated BMI
    energy_level INTEGER CHECK (energy_level BETWEEN 1 AND 10),
    digestion_quality INTEGER CHECK (digestion_quality BETWEEN 1 AND 10),
    sleep_quality INTEGER CHECK (sleep_quality BETWEEN 1 AND 10),
    stress_level INTEGER CHECK (stress_level BETWEEN 1 AND 10),
    notes TEXT,
    recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    doctor_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_reports_patient_id ON reports(patient_id);
CREATE INDEX IF NOT EXISTS idx_reports_doctor_id ON reports(doctor_id);
CREATE INDEX IF NOT EXISTS idx_reports_type ON reports(report_type);
CREATE INDEX IF NOT EXISTS idx_reports_generated_at ON reports(generated_at);

CREATE INDEX IF NOT EXISTS idx_patient_progress_patient_id ON patient_progress(patient_id);
CREATE INDEX IF NOT EXISTS idx_patient_progress_doctor_id ON patient_progress(doctor_id);
CREATE INDEX IF NOT EXISTS idx_patient_progress_recorded_at ON patient_progress(recorded_at);
