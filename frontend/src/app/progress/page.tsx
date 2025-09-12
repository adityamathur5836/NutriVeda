'use client';

import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { useToast } from '@/components/ui/Toast';
import {
  TrendingUpIcon,
  BarChartIcon,
  CalendarIcon,
  UserIcon,
  PlusIcon,
  DownloadIcon,
  FlowerIcon,
  ScaleIcon,
  HeartIcon
} from '@/components/ui/Icons';

interface ProgressData {
  id: string;
  patientId: string;
  patientName: string;
  date: string;
  weight: number;
  bodyFat?: number;
  muscleMass?: number;
  bmi: number;
  waistCircumference?: number;
  notes?: string;
}

const mockProgressData: ProgressData[] = [
  {
    id: '1',
    patientId: 'p1',
    patientName: 'Sarah Johnson',
    date: '2024-01-15',
    weight: 65,
    bodyFat: 22,
    muscleMass: 45,
    bmi: 23.9,
    waistCircumference: 75,
    notes: 'Feeling more energetic',
  },
  {
    id: '2',
    patientId: 'p1',
    patientName: 'Sarah Johnson',
    date: '2024-01-08',
    weight: 67,
    bodyFat: 24,
    muscleMass: 44,
    bmi: 24.7,
    waistCircumference: 78,
  },
  {
    id: '3',
    patientId: 'p2',
    patientName: 'Michael Chen',
    date: '2024-01-15',
    weight: 78,
    bodyFat: 18,
    muscleMass: 58,
    bmi: 25.5,
    waistCircumference: 85,
    notes: 'Improved digestion',
  },
];

export default function ProgressPage() {
  const { addToast } = useToast();
  const [progressData, setProgressData] = useState<ProgressData[]>(mockProgressData);
  const [selectedPatient, setSelectedPatient] = useState<string>('p1');
  const [timeRange, setTimeRange] = useState<string>('3months');
  const [showAddModal, setShowAddModal] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchProgressData();
  }, []);

  const fetchProgressData = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('authToken');
      const response = await fetch('http://localhost:5001/api/progress', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        setProgressData(data.data || mockProgressData);
      }
    } catch (error) {
      console.error('Error fetching progress data:', error);
      setProgressData(mockProgressData);
    } finally {
      setLoading(false);
    }
  };

  const filteredData = progressData.filter(data => data.patientId === selectedPatient);

  const handleAddMeasurement = () => {
    setShowAddModal(true);
  };

  const handleExportReport = () => {
    addToast({
      type: 'info',
      title: 'Export Report',
      message: 'PDF export functionality will be implemented soon.'
    });
  };

  const getProgressTrend = (current: number, previous: number) => {
    if (current > previous) return 'increase';
    if (current < previous) return 'decrease';
    return 'stable';
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'increase': return <TrendingUpIcon className="text-green-600" size={16} />;
      case 'decrease': return <TrendingUpIcon className="text-red-600 rotate-180" size={16} />;
      default: return <div className="w-4 h-4 bg-gray-400 rounded-full"></div>;
    }
  };
  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'increase': return 'text-green-600';
      case 'decrease': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };
  const latestData = filteredData[0];
  const previousData = filteredData[1];

  const calculateChange = (current: number, previous: number) => {
    const change = current - previous;
    const percentage = ((change / previous) * 100).toFixed(1);
    return { change: change.toFixed(1), percentage };
  };

  const getChangeColor = (change: number) => {
    if (change > 0) return 'text-error';
    if (change < 0) return 'text-success';
    return 'text-text-secondary';
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-slate-600">Loading progress data...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Progress Tracking</h1>
            <p className="text-slate-600 mt-1">Monitor patient health metrics and treatment progress</p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handleExportReport}
              className="bg-slate-100 text-slate-700 px-4 py-2 rounded-lg font-medium hover:bg-slate-200 transition-colors duration-200 flex items-center space-x-2"
            >
              <DownloadIcon size={18} />
              <span>Export Report</span>
            </button>

            <button
              onClick={handleAddMeasurement}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2"
            >
              <PlusIcon size={18} />
              <span>Add Measurement</span>
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Patient</label>
                <select
                  value={selectedPatient}
                  onChange={(e) => setSelectedPatient(e.target.value)}
                  className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="p1">Sarah Johnson</option>
                  <option value="p2">Michael Chen</option>
                  <option value="p3">Emily Davis</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Time Range</label>
                <select
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                  className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="1month">Last Month</option>
                  <option value="3months">Last 3 Months</option>
                  <option value="6months">Last 6 Months</option>
                  <option value="1year">Last Year</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Key Metrics Overview */}
        {latestData && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <ScaleIcon className="text-blue-600" size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Weight</p>
                  <p className="text-2xl font-bold text-slate-900">{latestData.weight} kg</p>
                  {previousData && (
                    <div className="flex items-center space-x-1 mt-1">
                      {getTrendIcon(getProgressTrend(latestData.weight, previousData.weight))}
                      <span className={`text-xs ${getTrendColor(getProgressTrend(latestData.weight, previousData.weight))}`}>
                        {Math.abs(latestData.weight - previousData.weight).toFixed(1)} kg
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <BarChartIcon className="text-green-600" size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-600">BMI</p>
                  <p className="text-2xl font-bold text-slate-900">{latestData.bmi}</p>
                  {previousData && (
                    <div className="flex items-center space-x-1 mt-1">
                      {getTrendIcon(getProgressTrend(latestData.bmi, previousData.bmi))}
                      <span className={`text-xs ${getTrendColor(getProgressTrend(latestData.bmi, previousData.bmi))}`}>
                        {Math.abs(latestData.bmi - previousData.bmi).toFixed(1)}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {latestData.bodyFat && (
              <div className="bg-white rounded-2xl border border-slate-200 p-6">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                    <HeartIcon className="text-orange-600" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Body Fat</p>
                    <p className="text-2xl font-bold text-slate-900">{latestData.bodyFat}%</p>
                    {previousData?.bodyFat && (
                      <div className="flex items-center space-x-1 mt-1">
                        {getTrendIcon(getProgressTrend(latestData.bodyFat, previousData.bodyFat))}
                        <span className={`text-xs ${getTrendColor(getProgressTrend(latestData.bodyFat, previousData.bodyFat))}`}>
                          {Math.abs(latestData.bodyFat - previousData.bodyFat).toFixed(1)}%
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {latestData.muscleMass && (
              <div className="bg-white rounded-2xl border border-slate-200 p-6">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                    <TrendingUpIcon className="text-purple-600" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Muscle Mass</p>
                    <p className="text-2xl font-bold text-slate-900">{latestData.muscleMass} kg</p>
                    {previousData?.muscleMass && (
                      <div className="flex items-center space-x-1 mt-1">
                        {getTrendIcon(getProgressTrend(latestData.muscleMass, previousData.muscleMass))}
                        <span className={`text-xs ${getTrendColor(getProgressTrend(latestData.muscleMass, previousData.muscleMass))}`}>
                          {Math.abs(latestData.muscleMass - previousData.muscleMass).toFixed(1)} kg
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Progress Charts */}
          <div className="lg:col-span-2 space-y-6">
            {/* Key Metrics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {latestData && (
                <>
                  <div className="bg-white rounded-2xl shadow-soft p-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-text-secondary text-sm">Weight</span>
                      <span className="text-2xl">⚖️</span>
                    </div>
                    <div className="text-2xl font-bold text-text-primary mb-1">
                      {latestData.weight} kg
                    </div>
                    {filteredData[1] && (
                      <div className={`text-sm ${getChangeColor(latestData.weight - filteredData[1].weight)}`}>
                        {latestData.weight - filteredData[1].weight > 0 ? '+' : ''}
                        {(latestData.weight - filteredData[1].weight).toFixed(1)} kg
                      </div>
                    )}
                  </div>

                  <div className="bg-white rounded-2xl shadow-soft p-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-text-secondary text-sm">BMI</span>
                      <span className="text-2xl">📊</span>
                    </div>
                    <div className="text-2xl font-bold text-text-primary mb-1">
                      {latestData.bmi}
                    </div>
                    {filteredData[1] && (
                      <div className={`text-sm ${getChangeColor(latestData.bmi - filteredData[1].bmi)}`}>
                        {latestData.bmi - filteredData[1].bmi > 0 ? '+' : ''}
                        {(latestData.bmi - filteredData[1].bmi).toFixed(1)}
                      </div>
                    )}
                  </div>

                  {latestData.bodyFat && (
                    <div className="bg-white rounded-2xl shadow-soft p-6">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-text-secondary text-sm">Body Fat</span>
                        <span className="text-2xl">🔥</span>
                      </div>
                      <div className="text-2xl font-bold text-text-primary mb-1">
                        {latestData.bodyFat}%
                      </div>
                      {filteredData[1]?.bodyFat && (
                        <div className={`text-sm ${getChangeColor(latestData.bodyFat - filteredData[1].bodyFat)}`}>
                          {latestData.bodyFat - filteredData[1].bodyFat > 0 ? '+' : ''}
                          {(latestData.bodyFat - filteredData[1].bodyFat).toFixed(1)}%
                        </div>
                      )}
                    </div>
                  )}

                  {latestData.muscleMass && (
                    <div className="bg-white rounded-2xl shadow-soft p-6">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-text-secondary text-sm">Muscle Mass</span>
                        <span className="text-2xl">💪</span>
                      </div>
                      <div className="text-2xl font-bold text-text-primary mb-1">
                        {latestData.muscleMass} kg
                      </div>
                      {filteredData[1]?.muscleMass && (
                        <div className={`text-sm ${getChangeColor(filteredData[1].muscleMass - latestData.muscleMass)}`}>
                          {latestData.muscleMass - filteredData[1].muscleMass > 0 ? '+' : ''}
                          {(latestData.muscleMass - filteredData[1].muscleMass).toFixed(1)} kg
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Progress Chart */}
            <div className="bg-white rounded-2xl shadow-soft p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-6">
                Weight Progress
              </h3>
              
              <div className="h-64 bg-background-tertiary rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl mb-2">📈</div>
                  <p className="text-text-secondary">Chart visualization would go here</p>
                  <p className="text-sm text-text-tertiary">Integration with charting library needed</p>
                </div>
              </div>
            </div>

            {/* Progress History */}
            <div className="bg-white rounded-2xl shadow-soft p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-6">
                Measurement History
              </h3>
              
              <div className="space-y-4">
                {filteredData.map((data) => (
                  <div key={data.id} className="border border-border-light rounded-xl p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="font-medium text-text-primary">
                          {new Date(data.date).toLocaleDateString()}
                        </div>
                        <div className="text-sm text-text-secondary">
                          Recorded by Dr. Smith
                        </div>
                      </div>
                      <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                        Edit
                      </button>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
                      <div>
                        <span className="text-xs text-text-tertiary">Weight</span>
                        <p className="font-medium text-text-primary">{data.weight} kg</p>
                      </div>
                      <div>
                        <span className="text-xs text-text-tertiary">BMI</span>
                        <p className="font-medium text-text-primary">{data.bmi}</p>
                      </div>
                      {data.bodyFat && (
                        <div>
                          <span className="text-xs text-text-tertiary">Body Fat</span>
                          <p className="font-medium text-text-primary">{data.bodyFat}%</p>
                        </div>
                      )}
                      {data.waistCircumference && (
                        <div>
                          <span className="text-xs text-text-tertiary">Waist</span>
                          <p className="font-medium text-text-primary">{data.waistCircumference} cm</p>
                        </div>
                      )}
                    </div>
                    
                    {data.notes && (
                      <div className="pt-3 border-t border-border-light">
                        <span className="text-xs text-text-tertiary">Notes</span>
                        <p className="text-sm text-text-secondary italic">"{data.notes}"</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Progress Summary */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-soft p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4">
                Progress Summary
              </h3>
              
              {latestData && filteredData[1] && (
                <div className="space-y-4">
                  <div className="text-center p-4 bg-background-tertiary rounded-xl">
                    <div className="text-2xl mb-2">🎯</div>
                    <div className="text-sm text-text-tertiary">Goal Progress</div>
                    <div className="text-lg font-semibold text-text-primary">
                      {((filteredData[1].weight - latestData.weight) / (filteredData[1].weight - 60) * 100).toFixed(0)}%
                    </div>
                    <div className="text-xs text-text-secondary">Target: 60 kg</div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-text-secondary">Weight Lost</span>
                      <span className="font-semibold text-success">
                        {(filteredData[1].weight - latestData.weight).toFixed(1)} kg
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-text-secondary">BMI Improvement</span>
                      <span className="font-semibold text-success">
                        {(filteredData[1].bmi - latestData.bmi).toFixed(1)}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-text-secondary">Time Period</span>
                      <span className="font-semibold text-text-primary">
                        {Math.ceil((new Date(latestData.date).getTime() - new Date(filteredData[1].date).getTime()) / (1000 * 60 * 60 * 24))} days
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="bg-white rounded-2xl shadow-soft p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4">
                Quick Actions
              </h3>
              
              <div className="space-y-3">
                <button className="w-full bg-primary-500 text-white py-3 rounded-xl font-medium hover:bg-primary-600 transition-colors">
                  Record Measurement
                </button>
                <button className="w-full bg-secondary-100 text-secondary-700 py-3 rounded-xl font-medium hover:bg-secondary-200 transition-colors">
                  Generate Report
                </button>
                <button className="w-full bg-neutral-100 text-text-secondary py-3 rounded-xl font-medium hover:bg-neutral-200 transition-colors">
                  Set New Goal
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
