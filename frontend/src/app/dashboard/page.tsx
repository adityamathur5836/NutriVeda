'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { apiClient } from '@/lib/api';
import { DashboardStats, Patient } from '@/types';

export default function DashboardPage() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentPatients, setRecentPatients] = useState<Patient[]>([]);
  const [loadingStats, setLoadingStats] = useState(true);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  useEffect(() => {
    if (isAuthenticated) {
      loadDashboardData();
    }
  }, [isAuthenticated]);

  const loadDashboardData = async () => {
    try {
      const [statsResponse, patientsResponse] = await Promise.all([
        apiClient.getPatientStats(),
        apiClient.getPatients({ limit: 5 })
      ]);

      if (statsResponse.success) {
        setStats(statsResponse.data);
      }

      if (patientsResponse.success) {
        setRecentPatients(patientsResponse.data);
      }
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoadingStats(false);
    }
  };

  if (isLoading || !isAuthenticated) {
    return (
      <div className="min-h-screen bg-ayurveda-gradient flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ayurveda-gradient">
      {/* Header */}
      <header className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-orange-600">NutriVeda</h1>
              <p className="text-gray-600">Welcome back, Dr. {user?.name}</p>
            </div>
            <button
              onClick={() => {
                // TODO: Implement logout
                console.log('Logout clicked');
              }}
              className="btn-outline"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {loadingStats ? (
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="card animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-8 bg-gray-200 rounded w-1/2"></div>
              </div>
            ))
          ) : (
            <>
              <div className="card">
                <h3 className="text-sm font-medium text-gray-600">Total Patients</h3>
                <p className="text-3xl font-bold text-orange-600">{stats?.total_patients || 0}</p>
              </div>
              <div className="card">
                <h3 className="text-sm font-medium text-gray-600">New This Month</h3>
                <p className="text-3xl font-bold text-green-600">{stats?.new_patients_last_30_days || 0}</p>
              </div>
              <div className="card">
                <h3 className="text-sm font-medium text-gray-600">Average Age</h3>
                <p className="text-3xl font-bold text-yellow-600">{stats?.average_age ? Math.round(stats.average_age) : 0}</p>
              </div>
              <div className="card">
                <h3 className="text-sm font-medium text-gray-600">Avg Weight</h3>
                <p className="text-3xl font-bold text-gray-600">{stats?.average_weight ? Math.round(stats.average_weight) : 0}kg</p>
              </div>
            </>
          )}
        </div>

        {/* Dosha Distribution */}
        {stats && (
          <div className="card mb-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Dosha Distribution</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{stats.vata_patients}</div>
                <div className="text-sm text-gray-600">Vata</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">{stats.pitta_patients}</div>
                <div className="text-sm text-gray-600">Pitta</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{stats.kapha_patients}</div>
                <div className="text-sm text-gray-600">Kapha</div>
              </div>
            </div>
          </div>
        )}

        {/* Recent Patients */}
        <div className="card">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Recent Patients</h3>
            <button
              onClick={() => router.push('/patients')}
              className="btn-outline"
            >
              View All
            </button>
          </div>
          
          {recentPatients.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-600">No patients found</p>
              <button
                onClick={() => router.push('/patients')}
                className="btn-primary mt-4"
              >
                Add Your First Patient
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {recentPatients.map((patient) => (
                <div key={patient.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <h4 className="font-medium text-gray-800">{patient.name}</h4>
                    <p className="text-sm text-gray-600">
                      {patient.age} years • {patient.gender} • {patient.dosha_type}
                    </p>
                  </div>
                  <button
                    onClick={() => router.push(`/patients/${patient.id}`)}
                    className="text-orange-600 hover:text-orange-700 text-sm font-medium"
                  >
                    View
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <button
            onClick={() => router.push('/patients')}
            className="card hover:shadow-lg transition-shadow cursor-pointer text-left"
          >
            <h3 className="text-lg font-semibold text-orange-600 mb-2">Manage Patients</h3>
            <p className="text-gray-600">Add new patients and manage existing ones</p>
          </button>

          <button
            onClick={() => router.push('/foods')}
            className="card hover:shadow-lg transition-shadow cursor-pointer text-left"
          >
            <h3 className="text-lg font-semibold text-green-600 mb-2">Food Database</h3>
            <p className="text-gray-600">Browse foods with Ayurvedic properties</p>
          </button>

          <button
            onClick={() => router.push('/diet-charts')}
            className="card hover:shadow-lg transition-shadow cursor-pointer text-left"
          >
            <h3 className="text-lg font-semibold text-yellow-600 mb-2">Diet Charts</h3>
            <p className="text-gray-600">Create and manage personalized diet plans</p>
          </button>
        </div>
      </main>
    </div>
  );
}
