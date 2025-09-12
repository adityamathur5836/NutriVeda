'use client';

import { useState, useEffect } from 'react';
import { useToast } from '@/components/ui/Toast';

interface ScheduleAppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: (appointment: any) => void;
}

interface Patient {
  id: string;
  name: string;
  phone: string;
  email: string;
}

interface AppointmentFormData {
  patient_id: string;
  appointment_date: string;
  appointment_time: string;
  type: 'consultation' | 'follow-up' | 'diet-review' | 'emergency';
  duration: number;
  notes: string;
  reminder_enabled: boolean;
}

export default function ScheduleAppointmentModal({ isOpen, onClose, onSuccess }: ScheduleAppointmentModalProps) {
  const { addToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [formData, setFormData] = useState<AppointmentFormData>({
    patient_id: '',
    appointment_date: '',
    appointment_time: '',
    type: 'consultation',
    duration: 30,
    notes: '',
    reminder_enabled: true
  });

  useEffect(() => {
    if (isOpen) {
      fetchPatients();
      // Set default date to tomorrow
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      setFormData(prev => ({
        ...prev,
        appointment_date: tomorrow.toISOString().split('T')[0]
      }));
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

  const handleInputChange = (field: keyof AppointmentFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('authToken');
      
      // Combine date and time
      const appointmentDateTime = new Date(`${formData.appointment_date}T${formData.appointment_time}`);
      
      const appointmentData = {
        ...formData,
        appointment_datetime: appointmentDateTime.toISOString(),
        status: 'scheduled'
      };

      const response = await fetch('http://localhost:5001/api/appointments', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(appointmentData)
      });

      if (response.ok) {
        const newAppointment = await response.json();
        const selectedPatient = patients.find(p => p.id === formData.patient_id);
        
        addToast({
          type: 'success',
          title: 'Appointment Scheduled',
          message: `Appointment with ${selectedPatient?.name} scheduled successfully.`
        });
        
        onSuccess?.(newAppointment);
        onClose();
        resetForm();
      } else {
        throw new Error('Failed to schedule appointment');
      }
    } catch (error) {
      addToast({
        type: 'error',
        title: 'Error Scheduling Appointment',
        message: 'Please check your information and try again.'
      });
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      patient_id: '',
      appointment_date: '',
      appointment_time: '',
      type: 'consultation',
      duration: 30,
      notes: '',
      reminder_enabled: true
    });
  };

  const getAppointmentTypeIcon = (type: string) => {
    const icons = {
      consultation: '🩺',
      'follow-up': '🔄',
      'diet-review': '📋',
      emergency: '🚨'
    };
    return icons[type as keyof typeof icons] || '📅';
  };

  const getAppointmentTypeColor = (type: string) => {
    const colors = {
      consultation: 'bg-blue-100 text-blue-700',
      'follow-up': 'bg-green-100 text-green-700',
      'diet-review': 'bg-purple-100 text-purple-700',
      emergency: 'bg-red-100 text-red-700'
    };
    return colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-700';
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Schedule Appointment</h2>
              <p className="text-slate-600 mt-1">Book a consultation with your patient</p>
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
                onChange={(e) => handleInputChange('patient_id', e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Choose a patient...</option>
                {patients.map((patient) => (
                  <option key={patient.id} value={patient.id}>
                    {patient.name} - {patient.phone}
                  </option>
                ))}
              </select>
            </div>

            {/* Appointment Type */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-3">Appointment Type *</label>
              <div className="grid grid-cols-2 gap-3">
                {(['consultation', 'follow-up', 'diet-review', 'emergency'] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => handleInputChange('type', type)}
                    className={`
                      p-4 rounded-lg border-2 transition-all duration-200 text-left
                      ${formData.type === type 
                        ? 'border-blue-500 bg-blue-50' 
                        : 'border-slate-200 hover:border-slate-300'
                      }
                    `}
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{getAppointmentTypeIcon(type)}</span>
                      <div>
                        <h4 className="font-medium text-slate-900 capitalize">
                          {type.replace('-', ' ')}
                        </h4>
                        <p className="text-sm text-slate-600">
                          {type === 'consultation' && 'Initial or general consultation'}
                          {type === 'follow-up' && 'Follow-up visit'}
                          {type === 'diet-review' && 'Diet plan review'}
                          {type === 'emergency' && 'Urgent consultation'}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Date and Time */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Date *</label>
                <input
                  type="date"
                  value={formData.appointment_date}
                  onChange={(e) => handleInputChange('appointment_date', e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Time *</label>
                <input
                  type="time"
                  value={formData.appointment_time}
                  onChange={(e) => handleInputChange('appointment_time', e.target.value)}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Duration */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Duration (minutes)</label>
              <select
                value={formData.duration}
                onChange={(e) => handleInputChange('duration', parseInt(e.target.value))}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value={15}>15 minutes</option>
                <option value={30}>30 minutes</option>
                <option value={45}>45 minutes</option>
                <option value={60}>1 hour</option>
                <option value={90}>1.5 hours</option>
                <option value={120}>2 hours</option>
              </select>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Notes</label>
              <textarea
                value={formData.notes}
                onChange={(e) => handleInputChange('notes', e.target.value)}
                rows={3}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Additional notes about the appointment..."
              />
            </div>

            {/* Reminder */}
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="reminder"
                checked={formData.reminder_enabled}
                onChange={(e) => handleInputChange('reminder_enabled', e.target.checked)}
                className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
              />
              <label htmlFor="reminder" className="text-sm font-medium text-slate-700">
                Send reminder to patient (24 hours before)
              </label>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-6 py-4 flex items-center justify-between border-t border-slate-200">
          <button
            onClick={onClose}
            className="px-4 py-2 text-slate-600 hover:text-slate-800 font-medium transition-colors"
          >
            Cancel
          </button>
          
          <button
            onClick={handleSubmit}
            disabled={loading || !formData.patient_id || !formData.appointment_date || !formData.appointment_time}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
          >
            {loading && <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
            <span>{loading ? 'Scheduling...' : 'Schedule Appointment'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
