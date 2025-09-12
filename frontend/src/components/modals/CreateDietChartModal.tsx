'use client';

import { useState, useEffect } from 'react';
import { useToast } from '@/components/ui/Toast';

interface CreateDietChartModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: (dietChart: any) => void;
}

interface Patient {
  id: string;
  name: string;
  primary_dosha: string;
  age: number;
  weight: number;
  height: number;
}

interface DietChartFormData {
  patient_id: string;
  title: string;
  description: string;
  duration_days: number;
  goals: string;
  restrictions: string;
  notes: string;
}

export default function CreateDietChartModal({ isOpen, onClose, onSuccess }: CreateDietChartModalProps) {
  const { addToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [formData, setFormData] = useState<DietChartFormData>({
    patient_id: '',
    title: '',
    description: '',
    duration_days: 30,
    goals: '',
    restrictions: '',
    notes: ''
  });

  useEffect(() => {
    if (isOpen) {
      fetchPatients();
    }
  }, [isOpen]);

  const fetchPatients = async () => {
    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch('http://localhost:5001/api/patients', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        setPatients(data.data || []);
      }
    } catch (error) {
      console.error('Error fetching patients:', error);
    }
  };

  const handlePatientSelect = (patientId: string) => {
    const patient = patients.find(p => p.id === patientId);
    setSelectedPatient(patient || null);
    setFormData(prev => ({ 
      ...prev, 
      patient_id: patientId,
      title: patient ? `Diet Plan for ${patient.name}` : ''
    }));
  };

  const handleInputChange = (field: keyof DietChartFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const generateAIDietChart = async () => {
    if (!selectedPatient) return;
    
    setLoading(true);
    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch('http://localhost:5001/api/diet-charts/generate', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          patient_id: selectedPatient.id,
          duration_days: formData.duration_days,
          goals: formData.goals,
          restrictions: formData.restrictions
        })
      });

      if (response.ok) {
        const newDietChart = await response.json();
        addToast({
          type: 'success',
          title: 'AI Diet Chart Generated',
          message: `Personalized diet chart created for ${selectedPatient.name}`
        });
        onSuccess?.(newDietChart);
        onClose();
        resetForm();
      } else {
        throw new Error('Failed to generate diet chart');
      }
    } catch (error) {
      addToast({
        type: 'error',
        title: 'Error Generating Diet Chart',
        message: 'Please try again or create manually.'
      });
    } finally {
      setLoading(false);
    }
  };

  const createManualDietChart = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch('http://localhost:5001/api/diet-charts', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        const newDietChart = await response.json();
        addToast({
          type: 'success',
          title: 'Diet Chart Created',
          message: `Diet chart created successfully for ${selectedPatient?.name}`
        });
        onSuccess?.(newDietChart);
        onClose();
        resetForm();
      } else {
        throw new Error('Failed to create diet chart');
      }
    } catch (error) {
      addToast({
        type: 'error',
        title: 'Error Creating Diet Chart',
        message: 'Please check your information and try again.'
      });
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      patient_id: '',
      title: '',
      description: '',
      duration_days: 30,
      goals: '',
      restrictions: '',
      notes: ''
    });
    setSelectedPatient(null);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Create Diet Chart</h2>
              <p className="text-slate-600 mt-1">Design personalized nutrition plan</p>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center hover:bg-slate-50 transition-colors"
            >
              <span className="text-slate-400">×</span>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          <div className="space-y-6">
            {/* Patient Selection */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Select Patient *</label>
              <select
                value={formData.patient_id}
                onChange={(e) => handlePatientSelect(e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="">Choose a patient...</option>
                {patients.map((patient) => (
                  <option key={patient.id} value={patient.id}>
                    {patient.name} - {patient.primary_dosha} dosha, Age {patient.age}
                  </option>
                ))}
              </select>
            </div>

            {selectedPatient && (
              <div className="bg-slate-50 rounded-lg p-4">
                <h4 className="font-medium text-slate-900 mb-2">Patient Overview</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-slate-600">Name:</span>
                    <p className="font-medium">{selectedPatient.name}</p>
                  </div>
                  <div>
                    <span className="text-slate-600">Primary Dosha:</span>
                    <p className="font-medium capitalize">{selectedPatient.primary_dosha}</p>
                  </div>
                  <div>
                    <span className="text-slate-600">Age:</span>
                    <p className="font-medium">{selectedPatient.age} years</p>
                  </div>
                  <div>
                    <span className="text-slate-600">BMI:</span>
                    <p className="font-medium">
                      {selectedPatient.weight && selectedPatient.height 
                        ? (selectedPatient.weight / Math.pow(selectedPatient.height / 100, 2)).toFixed(1)
                        : 'N/A'
                      }
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Diet Chart Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Chart Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="e.g., Weight Loss Plan, Digestive Health Plan"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Duration (Days)</label>
                <input
                  type="number"
                  value={formData.duration_days}
                  onChange={(e) => handleInputChange('duration_days', parseInt(e.target.value) || 30)}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  min="1"
                  max="365"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                rows={3}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Brief description of the diet plan objectives..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Health Goals</label>
              <textarea
                value={formData.goals}
                onChange={(e) => handleInputChange('goals', e.target.value)}
                rows={3}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Weight management, improved digestion, increased energy, etc."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Dietary Restrictions & Allergies</label>
              <textarea
                value={formData.restrictions}
                onChange={(e) => handleInputChange('restrictions', e.target.value)}
                rows={2}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Food allergies, intolerances, cultural restrictions..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Additional Notes</label>
              <textarea
                value={formData.notes}
                onChange={(e) => handleInputChange('notes', e.target.value)}
                rows={2}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Special instructions, timing preferences, lifestyle considerations..."
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-200">
          <div className="flex items-center justify-between">
            <button
              onClick={onClose}
              className="px-4 py-2 text-slate-600 hover:text-slate-800 font-medium transition-colors"
            >
              Cancel
            </button>
            
            <div className="flex space-x-3">
              <button
                onClick={generateAIDietChart}
                disabled={loading || !formData.patient_id || !formData.title}
                className="px-6 py-2 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
              >
                {loading && <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
                <span>🤖</span>
                <span>{loading ? 'Generating...' : 'AI Generate'}</span>
              </button>
              
              <button
                onClick={createManualDietChart}
                disabled={loading || !formData.patient_id || !formData.title}
                className="px-6 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
              >
                {loading && <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
                <span>{loading ? 'Creating...' : 'Create Manually'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
