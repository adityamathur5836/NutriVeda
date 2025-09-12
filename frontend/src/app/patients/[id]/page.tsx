'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { useToast } from '@/components/ui/Toast';
import { 
  ArrowLeftIcon,
  EditIcon,
  ClipboardIcon,
  CalendarIcon,
  HeartIcon,
  UserIcon,
  TrendingUpIcon
} from '@/components/ui/Icons';
import { formatDate, calculateBMI, getBMICategory, getDoshaColor } from '@/lib/utils';

interface Patient {
  id: string;
  name: string;
  email: string;
  phone: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  height: number;
  weight: number;
  primaryDosha: string;
  secondaryDosha: string;
  medicalHistory: string;
  currentSymptoms: string;
  dietaryRestrictions: string;
  lifestyle: string;
  address: string;
  created_at: string;
  updated_at: string;
}

interface DietChart {
  id: string;
  title: string;
  status: 'active' | 'completed' | 'paused';
  created_at: string;
  duration_days: number;
}

interface Appointment {
  id: string;
  date: string;
  type: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  notes: string;
}

export default function PatientDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { addToast } = useToast();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [dietCharts, setDietCharts] = useState<DietChart[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (params.id) {
      fetchPatientDetails(params.id as string);
    }
  }, [params.id]);

  const fetchPatientDetails = async (patientId: string) => {
    try {
      setLoading(true);
      const token = localStorage.getItem('authToken');
      
      // Fetch patient details
      const patientResponse = await fetch(`http://localhost:5001/api/patients/${patientId}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (patientResponse.ok) {
        const patientData = await patientResponse.json();
        setPatient(patientData.data);
      } else {
        // Mock data for development
        setPatient({
          id: patientId,
          name: 'Priya Sharma',
          email: 'priya.sharma@email.com',
          phone: '+91 98765 43210',
          age: 32,
          gender: 'female',
          height: 165,
          weight: 68,
          primaryDosha: 'Kapha',
          secondaryDosha: 'Pitta',
          medicalHistory: 'Mild hypertension, family history of diabetes',
          currentSymptoms: 'Fatigue, digestive issues, weight gain',
          dietaryRestrictions: 'Vegetarian, lactose intolerant',
          lifestyle: 'Sedentary job, irregular sleep patterns, high stress',
          address: 'Mumbai, Maharashtra, India',
          created_at: '2024-01-15T10:00:00Z',
          updated_at: '2024-01-20T14:30:00Z'
        });

        setDietCharts([
          {
            id: '1',
            title: 'Weight Management Plan',
            status: 'active',
            created_at: '2024-01-15T10:00:00Z',
            duration_days: 90
          },
          {
            id: '2',
            title: 'Digestive Health Plan',
            status: 'completed',
            created_at: '2024-01-01T09:00:00Z',
            duration_days: 30
          }
        ]);

        setAppointments([
          {
            id: '1',
            date: '2024-01-25T10:00:00Z',
            type: 'Follow-up Consultation',
            status: 'scheduled',
            notes: 'Review progress and adjust diet plan'
          },
          {
            id: '2',
            date: '2024-01-15T14:00:00Z',
            type: 'Initial Consultation',
            status: 'completed',
            notes: 'Comprehensive health assessment completed'
          }
        ]);
      }
    } catch (error) {
      console.error('Error fetching patient details:', error);
      addToast({
        type: 'error',
        title: 'Error Loading Patient',
        message: 'Please try again or contact support.'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleEditPatient = () => {
    addToast({
      type: 'info',
      title: 'Edit Patient',
      message: 'Edit functionality will be implemented soon.'
    });
  };

  const handleCreateDietChart = () => {
    router.push(`/diet-charts/new?patient=${patient?.id}`);
  };

  const handleScheduleAppointment = () => {
    addToast({
      type: 'info',
      title: 'Schedule Appointment',
      message: 'Appointment scheduling will be implemented soon.'
    });
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-slate-600">Loading patient details...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (!patient) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <UserIcon className="mx-auto text-slate-400 mb-4" size={48} />
          <h3 className="text-lg font-medium text-slate-900 mb-2">Patient Not Found</h3>
          <p className="text-slate-600 mb-6">The patient you're looking for doesn't exist or has been removed.</p>
          <button
            onClick={() => router.push('/patients')}
            className="bg-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors duration-200"
          >
            Back to Patients
          </button>
        </div>
      </DashboardLayout>
    );
  }

  const bmi = calculateBMI(patient.weight, patient.height);
  const bmiCategory = getBMICategory(bmi);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => router.push('/patients')}
              className="p-2 text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors duration-200"
            >
              <ArrowLeftIcon size={20} />
            </button>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">{patient.name}</h1>
              <p className="text-slate-600 mt-1">Patient ID: {patient.id}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={handleEditPatient}
              className="bg-slate-100 text-slate-700 px-4 py-2 rounded-lg font-medium hover:bg-slate-200 transition-colors duration-200 flex items-center space-x-2"
            >
              <EditIcon size={18} />
              <span>Edit</span>
            </button>
            
            <button
              onClick={handleCreateDietChart}
              className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors duration-200 flex items-center space-x-2"
            >
              <ClipboardIcon size={18} />
              <span>New Diet Chart</span>
            </button>
            
            <button
              onClick={handleScheduleAppointment}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2"
            >
              <CalendarIcon size={18} />
              <span>Schedule</span>
            </button>
          </div>
        </div>

        {/* Patient Overview Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Basic Information */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center space-x-2">
              <UserIcon className="text-blue-600" size={20} />
              <span>Basic Information</span>
            </h3>
            
            <div className="space-y-3">
              <div>
                <span className="text-sm text-slate-500">Email:</span>
                <p className="font-medium text-slate-900">{patient.email}</p>
              </div>
              <div>
                <span className="text-sm text-slate-500">Phone:</span>
                <p className="font-medium text-slate-900">{patient.phone}</p>
              </div>
              <div>
                <span className="text-sm text-slate-500">Age & Gender:</span>
                <p className="font-medium text-slate-900">{patient.age} years, {patient.gender}</p>
              </div>
              <div>
                <span className="text-sm text-slate-500">Address:</span>
                <p className="font-medium text-slate-900">{patient.address}</p>
              </div>
            </div>
          </div>

          {/* Health Metrics */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center space-x-2">
              <HeartIcon className="text-red-600" size={20} />
              <span>Health Metrics</span>
            </h3>
            
            <div className="space-y-3">
              <div>
                <span className="text-sm text-slate-500">Height:</span>
                <p className="font-medium text-slate-900">{patient.height} cm</p>
              </div>
              <div>
                <span className="text-sm text-slate-500">Weight:</span>
                <p className="font-medium text-slate-900">{patient.weight} kg</p>
              </div>
              <div>
                <span className="text-sm text-slate-500">BMI:</span>
                <p className="font-medium text-slate-900">
                  {bmi.toFixed(1)} - {bmiCategory}
                </p>
              </div>
              <div>
                <span className="text-sm text-slate-500">Primary Dosha:</span>
                <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${getDoshaColor(patient.primaryDosha)}`}>
                  {patient.primaryDosha}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center space-x-2">
              <TrendingUpIcon className="text-green-600" size={20} />
              <span>Quick Stats</span>
            </h3>
            
            <div className="space-y-3">
              <div>
                <span className="text-sm text-slate-500">Active Diet Charts:</span>
                <p className="font-medium text-slate-900">{dietCharts.filter(d => d.status === 'active').length}</p>
              </div>
              <div>
                <span className="text-sm text-slate-500">Total Appointments:</span>
                <p className="font-medium text-slate-900">{appointments.length}</p>
              </div>
              <div>
                <span className="text-sm text-slate-500">Patient Since:</span>
                <p className="font-medium text-slate-900">{formatDate(patient.created_at)}</p>
              </div>
              <div>
                <span className="text-sm text-slate-500">Last Updated:</span>
                <p className="font-medium text-slate-900">{formatDate(patient.updated_at)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Information */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Medical History & Symptoms */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Medical Information</h3>
            
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-slate-900 mb-2">Current Symptoms</h4>
                <p className="text-slate-700 text-sm">{patient.currentSymptoms || 'No current symptoms reported'}</p>
              </div>
              
              <div>
                <h4 className="font-medium text-slate-900 mb-2">Medical History</h4>
                <p className="text-slate-700 text-sm">{patient.medicalHistory || 'No significant medical history'}</p>
              </div>
              
              <div>
                <h4 className="font-medium text-slate-900 mb-2">Dietary Restrictions</h4>
                <p className="text-slate-700 text-sm">{patient.dietaryRestrictions || 'No dietary restrictions'}</p>
              </div>
              
              <div>
                <h4 className="font-medium text-slate-900 mb-2">Lifestyle</h4>
                <p className="text-slate-700 text-sm">{patient.lifestyle || 'No lifestyle information provided'}</p>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Recent Activity</h3>
            
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-slate-900 mb-3">Diet Charts</h4>
                <div className="space-y-2">
                  {dietCharts.map((chart) => (
                    <div key={chart.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <div>
                        <p className="font-medium text-slate-900 text-sm">{chart.title}</p>
                        <p className="text-xs text-slate-600">{formatDate(chart.created_at)}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        chart.status === 'active' ? 'bg-green-100 text-green-800' :
                        chart.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {chart.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="font-medium text-slate-900 mb-3">Appointments</h4>
                <div className="space-y-2">
                  {appointments.map((appointment) => (
                    <div key={appointment.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <div>
                        <p className="font-medium text-slate-900 text-sm">{appointment.type}</p>
                        <p className="text-xs text-slate-600">{formatDate(appointment.date)}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        appointment.status === 'scheduled' ? 'bg-blue-100 text-blue-800' :
                        appointment.status === 'completed' ? 'bg-green-100 text-green-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {appointment.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
