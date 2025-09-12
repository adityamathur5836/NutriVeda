'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';

interface HealthInsight {
  id: string;
  type: 'recommendation' | 'warning' | 'achievement' | 'trend';
  title: string;
  description: string;
  patientId?: string;
  patientName?: string;
  priority: 'high' | 'medium' | 'low';
  date: string;
  actionRequired: boolean;
}

const mockInsights: HealthInsight[] = [
  {
    id: '1',
    type: 'warning',
    title: 'Rapid Weight Loss Detected',
    description: 'Sarah Johnson has lost 3kg in the past week, which exceeds the recommended rate. Consider adjusting her meal plan.',
    patientId: 'p1',
    patientName: 'Sarah Johnson',
    priority: 'high',
    date: '2024-01-15T10:30:00Z',
    actionRequired: true,
  },
  {
    id: '2',
    type: 'achievement',
    title: 'BMI Goal Achieved',
    description: 'Michael Chen has successfully reached his target BMI of 24.5. Congratulations!',
    patientId: 'p2',
    patientName: 'Michael Chen',
    priority: 'medium',
    date: '2024-01-14T14:20:00Z',
    actionRequired: false,
  },
  {
    id: '3',
    type: 'recommendation',
    title: 'Seasonal Diet Adjustment',
    description: 'Winter season approaching. Consider increasing warming foods and reducing cold foods for Vata patients.',
    priority: 'medium',
    date: '2024-01-13T09:00:00Z',
    actionRequired: false,
  },
  {
    id: '4',
    type: 'trend',
    title: 'Improved Patient Compliance',
    description: 'Overall patient adherence to meal plans has increased by 15% this month.',
    priority: 'low',
    date: '2024-01-12T16:45:00Z',
    actionRequired: false,
  },
];

export default function HealthInsightsPage() {
  const [insights, setInsights] = useState<HealthInsight[]>(mockInsights);
  const [filterType, setFilterType] = useState<string>('all');
  const [filterPriority, setFilterPriority] = useState<string>('all');
  const [showActionRequired, setShowActionRequired] = useState(false);

  const filteredInsights = insights.filter(insight => {
    const matchesType = filterType === 'all' || insight.type === filterType;
    const matchesPriority = filterPriority === 'all' || insight.priority === filterPriority;
    const matchesAction = !showActionRequired || insight.actionRequired;
    return matchesType && matchesPriority && matchesAction;
  });

  const getInsightIcon = (type: HealthInsight['type']) => {
    switch (type) {
      case 'warning':
        return '⚠️';
      case 'recommendation':
        return '💡';
      case 'achievement':
        return '🎉';
      case 'trend':
        return '📈';
      default:
        return 'ℹ️';
    }
  };

  const getInsightColor = (type: HealthInsight['type']) => {
    switch (type) {
      case 'warning':
        return 'bg-red-50 border-red-200 text-red-800';
      case 'recommendation':
        return 'bg-blue-50 border-blue-200 text-blue-800';
      case 'achievement':
        return 'bg-green-50 border-green-200 text-green-800';
      case 'trend':
        return 'bg-purple-50 border-purple-200 text-purple-800';
      default:
        return 'bg-neutral-50 border-neutral-200 text-neutral-800';
    }
  };

  const getPriorityColor = (priority: HealthInsight['priority']) => {
    switch (priority) {
      case 'high':
        return 'bg-error text-white';
      case 'medium':
        return 'bg-warning text-white';
      case 'low':
        return 'bg-success text-white';
      default:
        return 'bg-neutral-400 text-white';
    }
  };

  const markAsRead = (id: string) => {
    setInsights(insights.map(insight => 
      insight.id === id 
        ? { ...insight, actionRequired: false }
        : insight
    ));
  };

  return (
    <DashboardLayout>
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold text-text-primary mb-2">
            Health Insights
          </h1>
          <p className="text-text-secondary">
            AI-powered insights and recommendations for patient care
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-soft p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-4 py-3 border border-border-light rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-200"
            >
              <option value="all">All Types</option>
              <option value="warning">Warnings</option>
              <option value="recommendation">Recommendations</option>
              <option value="achievement">Achievements</option>
              <option value="trend">Trends</option>
            </select>

            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="px-4 py-3 border border-border-light rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-200"
            >
              <option value="all">All Priorities</option>
              <option value="high">High Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="low">Low Priority</option>
            </select>

            <label className="flex items-center space-x-2 px-4 py-3 border border-border-light rounded-xl cursor-pointer">
              <input
                type="checkbox"
                checked={showActionRequired}
                onChange={(e) => setShowActionRequired(e.target.checked)}
                className="rounded border-border-light text-primary-500 focus:ring-primary-200"
              />
              <span className="text-text-secondary">Action Required Only</span>
            </label>

            <button className="bg-primary-500 text-white px-4 py-3 rounded-xl font-medium hover:bg-primary-600 transition-colors">
              Generate Report
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Insights List */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {filteredInsights.map((insight) => (
                <div
                  key={insight.id}
                  className={`border-2 rounded-2xl p-6 ${getInsightColor(insight.type)}`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{getInsightIcon(insight.type)}</span>
                      <div>
                        <h3 className="font-semibold text-lg">{insight.title}</h3>
                        {insight.patientName && (
                          <p className="text-sm opacity-75">Patient: {insight.patientName}</p>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getPriorityColor(insight.priority)}`}>
                        {insight.priority}
                      </span>
                      {insight.actionRequired && (
                        <span className="px-3 py-1 bg-red-500 text-white rounded-full text-xs font-medium">
                          Action Required
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <p className="mb-4 opacity-90">{insight.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm opacity-75">
                      {new Date(insight.date).toLocaleDateString()} at {new Date(insight.date).toLocaleTimeString()}
                    </span>
                    
                    <div className="flex items-center space-x-2">
                      {insight.actionRequired && (
                        <button
                          onClick={() => markAsRead(insight.id)}
                          className="bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                        >
                          Mark as Read
                        </button>
                      )}
                      <button className="bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredInsights.length === 0 && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">
                  No insights found
                </h3>
                <p className="text-text-secondary">
                  Try adjusting your filters or check back later for new insights
                </p>
              </div>
            )}
          </div>

          {/* Insights Summary */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-soft p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4">
                Insights Summary
              </h3>
              
              <div className="space-y-4">
                {['warning', 'recommendation', 'achievement', 'trend'].map((type) => {
                  const count = insights.filter(insight => insight.type === type).length;
                  return (
                    <div key={type} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="text-lg">{getInsightIcon(type as HealthInsight['type'])}</span>
                        <span className="text-text-secondary capitalize">{type}s</span>
                      </div>
                      <span className="font-semibold text-text-primary">{count}</span>
                    </div>
                  );
                })}
              </div>
              
              <div className="mt-6 pt-6 border-t border-border-light">
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary">Action Required</span>
                  <span className="font-semibold text-error">
                    {insights.filter(insight => insight.actionRequired).length}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-soft p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4">
                Priority Breakdown
              </h3>
              
              <div className="space-y-3">
                {['high', 'medium', 'low'].map((priority) => {
                  const count = insights.filter(insight => insight.priority === priority).length;
                  const percentage = insights.length > 0 ? (count / insights.length * 100).toFixed(0) : 0;
                  
                  return (
                    <div key={priority}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-text-secondary capitalize">{priority} Priority</span>
                        <span className="text-sm text-text-tertiary">{count} ({percentage}%)</span>
                      </div>
                      <div className="w-full bg-background-tertiary rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            priority === 'high' ? 'bg-error' :
                            priority === 'medium' ? 'bg-warning' : 'bg-success'
                          }`}
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-soft p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4">
                Quick Actions
              </h3>
              
              <div className="space-y-3">
                <button className="w-full bg-primary-500 text-white py-3 rounded-xl font-medium hover:bg-primary-600 transition-colors">
                  Generate AI Insights
                </button>
                <button className="w-full bg-secondary-100 text-secondary-700 py-3 rounded-xl font-medium hover:bg-secondary-200 transition-colors">
                  Export Report
                </button>
                <button className="w-full bg-neutral-100 text-text-secondary py-3 rounded-xl font-medium hover:bg-neutral-200 transition-colors">
                  Configure Alerts
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
