'use client';

import { useState, useEffect, Suspense, lazy } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { useAuth } from '../../hooks/useAuth';
import { performanceMonitor } from '../../lib/performance';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

// Lazy load dashboard components for better performance
const StatsCards = lazy(() => import('../../components/dashboard/StatsCards'));
const RecentActivity = lazy(() => import('../../components/dashboard/RecentActivity'));
const PatientOverview = lazy(() => import('../../components/dashboard/PatientOverview'));
const HealthInsights = lazy(() => import('../../components/dashboard/HealthInsights'));
const QuickActions = lazy(() => import('../../components/dashboard/QuickActions'));
const UpcomingAppointments = lazy(() => import('../../components/dashboard/UpcomingAppointments'));
const AyurvedicTips = lazy(() => import('../../components/dashboard/AyurvedicTips'));
const ProgressCharts = lazy(() => import('../../components/dashboard/ProgressCharts'));

interface DashboardData {
  stats: {
    totalPatients: number;
    activeDietCharts: number;
    todayAppointments: number;
    pendingReviews: number;
  };
  recentActivity: Array<{
    id: string;
    type: 'appointment' | 'diet_chart' | 'patient' | 'message';
    title: string;
    description: string;
    timestamp: string;
    patient?: string;
  }>;
  upcomingAppointments: Array<{
    id: string;
    patient_name: string;
    time: string;
    type: string;
    status: 'confirmed' | 'pending' | 'cancelled';
  }>;
  healthMetrics: {
    patientCompliance: number;
    averageBMI: number;
    doshaDistribution: {
      vata: number;
      pitta: number;
      kapha: number;
    };
  };
}

export default function DashboardPage() {
  const { user } = useAuth();
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const endTiming = performanceMonitor.startTiming('dashboard_load');
    fetchDashboardData().finally(() => {
      endTiming();
    });
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('authToken');

      const response = await fetch('http://localhost:5001/api/dashboard/overview', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error('Failed to fetch dashboard data');
      }

      const data = await response.json();
      setDashboardData(data.data);
    } catch (err) {
      console.error('Dashboard fetch error:', err);
      // Set mock data for development
      setDashboardData({
        stats: {
          totalPatients: 127,
          activeDietCharts: 89,
          todayAppointments: 8,
          pendingReviews: 12
        },
        recentActivity: [
          {
            id: '1',
            type: 'appointment',
            title: 'Consultation Completed',
            description: 'Follow-up consultation with Priya Sharma',
            timestamp: '2 hours ago',
            patient: 'Priya Sharma'
          },
          {
            id: '2',
            type: 'diet_chart',
            title: 'Diet Chart Updated',
            description: 'Modified diet plan for Rajesh Kumar',
            timestamp: '4 hours ago',
            patient: 'Rajesh Kumar'
          },
          {
            id: '3',
            type: 'patient',
            title: 'New Patient Registered',
            description: 'Anita Patel joined your practice',
            timestamp: '6 hours ago',
            patient: 'Anita Patel'
          }
        ],
        upcomingAppointments: [
          {
            id: '1',
            patient_name: 'Vikram Singh',
            time: '10:30 AM',
            type: 'Initial Consultation',
            status: 'confirmed'
          },
          {
            id: '2',
            patient_name: 'Meera Gupta',
            time: '2:00 PM',
            type: 'Follow-up',
            status: 'confirmed'
          },
          {
            id: '3',
            patient_name: 'Arjun Reddy',
            time: '4:30 PM',
            type: 'Diet Review',
            status: 'pending'
          }
        ],
        healthMetrics: {
          patientCompliance: 78,
          averageBMI: 24.2,
          doshaDistribution: {
            vata: 35,
            pitta: 40,
            kapha: 25
          }
        }
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="animate-pulse space-y-8">
          <div className="h-8 bg-slate-200 rounded-lg w-64"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-32 bg-slate-200 rounded-xl"></div>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 h-96 bg-slate-200 rounded-xl"></div>
            <div className="h-96 bg-slate-200 rounded-xl"></div>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Welcome Header */}
        <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-8 border border-blue-100">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 mb-2">
                Welcome back, Dr. {user?.name || 'Doctor'} 🙏
              </h1>
              <p className="text-slate-600 text-lg">
                Ready to help your patients achieve optimal health through Ayurveda
              </p>
            </div>
            <div className="hidden md:block">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-green-400 rounded-full flex items-center justify-center">
                <span className="text-3xl">🧘‍♂️</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <Suspense fallback={<LoadingSpinner />}>
          {dashboardData && <StatsCards stats={dashboardData.stats} />}
        </Suspense>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <Suspense fallback={<LoadingSpinner />}>
              {dashboardData && <PatientOverview metrics={dashboardData.healthMetrics} />}
            </Suspense>
            <Suspense fallback={<LoadingSpinner />}>
              {dashboardData && <ProgressCharts />}
            </Suspense>
            <Suspense fallback={<LoadingSpinner />}>
              {dashboardData && <RecentActivity activities={dashboardData.recentActivity} />}
            </Suspense>
          </div>

          {/* Right Column - Sidebar Content */}
          <div className="space-y-8">
            <Suspense fallback={<LoadingSpinner />}>
              <QuickActions />
            </Suspense>
            <Suspense fallback={<LoadingSpinner />}>
              {dashboardData && <UpcomingAppointments appointments={dashboardData.upcomingAppointments} />}
            </Suspense>
            <Suspense fallback={<LoadingSpinner />}>
              <HealthInsights />
            </Suspense>
            <Suspense fallback={<LoadingSpinner />}>
              <AyurvedicTips />
            </Suspense>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
