'use client';

import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { useToast } from '@/components/ui/Toast';
import CreateDietChartModal from '@/components/modals/CreateDietChartModal';
import {
  PlusIcon,
  EditIcon,
  TrashIcon,
  DownloadIcon,
  ClipboardIcon,
  UsersIcon,
  CalendarIcon,
  CheckIcon
} from '@/components/ui/Icons';

interface DietChart {
  id: string;
  title: string;
  description: string;
  patient_name: string;
  patient_id: string;
  duration_days: number;
  created_at: string;
  status: 'active' | 'completed' | 'paused';
  goals: string;
  restrictions: string;
  notes: string;
}

export default function DietChartsPage() {
  const { addToast } = useToast();
  const [dietCharts, setDietCharts] = useState<DietChart[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'completed' | 'paused'>('all');

  useEffect(() => {
    fetchDietCharts();
  }, []);

  const fetchDietCharts = async () => {
    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch('http://localhost:5001/api/diet-charts', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        setDietCharts(data.data || []);
      } else {
        // Mock data for development
        setDietCharts([
          {
            id: '1',
            title: 'Weight Loss Plan - Priya Sharma',
            description: 'Comprehensive weight management plan focusing on Kapha balancing',
            patient_name: 'Priya Sharma',
            patient_id: '1',
            duration_days: 90,
            created_at: '2024-01-15T10:00:00Z',
            status: 'active',
            goals: 'Lose 10kg, improve digestion, increase energy levels',
            restrictions: 'No dairy, gluten-free, vegetarian',
            notes: 'Patient prefers morning workouts, works night shifts'
          },
          {
            id: '2',
            title: 'Digestive Health Plan - Rajesh Kumar',
            description: 'Pitta-pacifying diet for acid reflux and digestive issues',
            patient_name: 'Rajesh Kumar',
            patient_id: '2',
            duration_days: 60,
            created_at: '2024-01-10T14:30:00Z',
            status: 'active',
            goals: 'Reduce acidity, improve gut health, better sleep',
            restrictions: 'No spicy food, no citrus, limited caffeine',
            notes: 'High stress job, travels frequently'
          },
          {
            id: '3',
            title: 'Immunity Boost Plan - Anita Patel',
            description: 'Vata-balancing nutrition plan for immune system support',
            patient_name: 'Anita Patel',
            patient_id: '3',
            duration_days: 45,
            created_at: '2024-01-05T09:15:00Z',
            status: 'completed',
            goals: 'Strengthen immunity, reduce fatigue, better mental clarity',
            restrictions: 'Nut allergies, lactose intolerant',
            notes: 'Completed successfully, patient very satisfied'
          }
        ]);
      }
    } catch (error) {
      console.error('Error fetching diet charts:', error);
      addToast({
        type: 'error',
        title: 'Error Loading Diet Charts',
        message: 'Please try refreshing the page.'
      });
    } finally {
      setLoading(false);
    }
  };

  const filteredCharts = dietCharts.filter(chart => {
    const matchesSearch = chart.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         chart.patient_name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || chart.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    const colors = {
      active: 'bg-green-100 text-green-800',
      completed: 'bg-blue-100 text-blue-800',
      paused: 'bg-yellow-100 text-yellow-800'
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status: string) => {
    const icons = {
      active: '🟢',
      completed: '✅',
      paused: '⏸️'
    };
    return icons[status as keyof typeof icons] || '⚪';
  };

  const handleEdit = (chartId: string) => {
    addToast({
      type: 'info',
      title: 'Edit Diet Chart',
      message: 'Edit functionality will be implemented soon.'
    });
  };

  const handleDelete = (chartId: string) => {
    addToast({
      type: 'warning',
      title: 'Delete Diet Chart',
      message: 'Delete functionality will be implemented soon.'
    });
  };

  const handleDownload = (chartId: string) => {
    addToast({
      type: 'info',
      title: 'Download Diet Chart',
      message: 'PDF download functionality will be implemented soon.'
    });
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-slate-600">Loading diet charts...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <>
      <DashboardLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Diet Charts</h1>
              <p className="text-slate-600 mt-1">Manage personalized nutrition plans for your patients</p>
            </div>
            <button
              onClick={() => setShowCreateModal(true)}
              className="bg-green-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-green-700 transition-colors duration-200 flex items-center space-x-2 shadow-sm"
            >
              <PlusIcon size={20} />
              <span>Create Diet Chart</span>
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <ClipboardIcon className="text-green-600" size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Total Charts</p>
                  <p className="text-2xl font-bold text-slate-900">{dietCharts.length}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <UsersIcon className="text-blue-600" size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Active Plans</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {dietCharts.filter(c => c.status === 'active').length}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                  <CheckIcon className="text-purple-600" size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Completed</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {dietCharts.filter(c => c.status === 'completed').length}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                  <CalendarIcon className="text-amber-600" size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Avg Duration</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {Math.round(dietCharts.reduce((acc, c) => acc + c.duration_days, 0) / dietCharts.length || 0)} days
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
              <div className="flex-1 max-w-md">
                <input
                  type="text"
                  placeholder="Search diet charts or patients..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>

              <div className="flex space-x-3">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as any)}
                  className="px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="completed">Completed</option>
                  <option value="paused">Paused</option>
                </select>
              </div>
            </div>
          </div>

          {/* Diet Charts List */}
          <div className="space-y-4">
            {filteredCharts.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
                <ClipboardIcon className="mx-auto text-slate-400 mb-4" size={48} />
                <h3 className="text-lg font-medium text-slate-900 mb-2">No Diet Charts Found</h3>
                <p className="text-slate-600 mb-6">
                  {searchTerm || statusFilter !== 'all'
                    ? 'Try adjusting your search or filters.'
                    : 'Create your first diet chart to get started.'
                  }
                </p>
                {!searchTerm && statusFilter === 'all' && (
                  <button
                    onClick={() => setShowCreateModal(true)}
                    className="bg-green-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-green-700 transition-colors duration-200"
                  >
                    Create First Diet Chart
                  </button>
                )}
              </div>
            ) : (
              filteredCharts.map((chart) => (
                <div key={chart.id} className="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-md transition-shadow duration-200">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-3">
                        <h3 className="text-lg font-semibold text-slate-900">{chart.title}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(chart.status)}`}>
                          {getStatusIcon(chart.status)} {chart.status.charAt(0).toUpperCase() + chart.status.slice(1)}
                        </span>
                      </div>

                      <p className="text-slate-600 mb-4">{chart.description}</p>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-slate-500">Patient:</span>
                          <p className="font-medium text-slate-900">{chart.patient_name}</p>
                        </div>
                        <div>
                          <span className="text-slate-500">Duration:</span>
                          <p className="font-medium text-slate-900">{chart.duration_days} days</p>
                        </div>
                        <div>
                          <span className="text-slate-500">Created:</span>
                          <p className="font-medium text-slate-900">
                            {new Date(chart.created_at).toLocaleDateString()}
                          </p>
                        </div>
                      </div>

                      {chart.goals && (
                        <div className="mt-4">
                          <span className="text-slate-500 text-sm">Goals:</span>
                          <p className="text-slate-700 text-sm mt-1">{chart.goals}</p>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center space-x-2 ml-6">
                      <button
                        onClick={() => handleEdit(chart.id)}
                        className="p-2 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200"
                        title="Edit Diet Chart"
                      >
                        <EditIcon size={18} />
                      </button>

                      <button
                        onClick={() => handleDownload(chart.id)}
                        className="p-2 text-slate-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors duration-200"
                        title="Download PDF"
                      >
                        <DownloadIcon size={18} />
                      </button>

                      <button
                        onClick={() => handleDelete(chart.id)}
                        className="p-2 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
                        title="Delete Diet Chart"
                      >
                        <TrashIcon size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </DashboardLayout>

      {/* Create Diet Chart Modal */}
      <CreateDietChartModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSuccess={(newChart) => {
          setDietCharts(prev => [newChart, ...prev]);
          addToast({
            type: 'success',
            title: 'Diet Chart Created',
            message: 'New diet chart has been created successfully.'
          });
        }}
      />
    </>
  );
}
