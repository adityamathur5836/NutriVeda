'use client';

import { useState } from 'react';

interface Activity {
  id: string;
  type: 'appointment' | 'diet_chart' | 'patient' | 'message';
  title: string;
  description: string;
  timestamp: string;
  patient?: string;
}

interface RecentActivityProps {
  activities: Activity[];
}

export default function RecentActivity({ activities }: RecentActivityProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const getActivityIcon = (type: string) => {
    const icons = {
      appointment: '📅',
      diet_chart: '📋',
      patient: '👤',
      message: '💬'
    };
    return icons[type as keyof typeof icons] || '📝';
  };

  const getActivityColor = (type: string) => {
    const colors = {
      appointment: 'bg-blue-100 text-blue-700 border-blue-200',
      diet_chart: 'bg-green-100 text-green-700 border-green-200',
      patient: 'bg-purple-100 text-purple-700 border-purple-200',
      message: 'bg-amber-100 text-amber-700 border-amber-200'
    };
    return colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-700 border-gray-200';
  };

  const filters = [
    { key: 'all', label: 'All Activities', count: activities.length },
    { key: 'appointment', label: 'Appointments', count: activities.filter(a => a.type === 'appointment').length },
    { key: 'diet_chart', label: 'Diet Charts', count: activities.filter(a => a.type === 'diet_chart').length },
    { key: 'patient', label: 'Patients', count: activities.filter(a => a.type === 'patient').length },
    { key: 'message', label: 'Messages', count: activities.filter(a => a.type === 'message').length }
  ];

  const filteredActivities = selectedFilter === 'all' 
    ? activities 
    : activities.filter(activity => activity.type === selectedFilter);

  const formatTimestamp = (timestamp: string) => {
    // Simple timestamp formatting - in real app, use proper date library
    return timestamp;
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-slate-900">Recent Activity</h2>
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-blue-500 rounded-lg flex items-center justify-center">
            <span className="text-white text-sm">📊</span>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {filters.map((filter) => (
          <button
            key={filter.key}
            onClick={() => setSelectedFilter(filter.key)}
            className={`
              px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200
              ${selectedFilter === filter.key
                ? 'bg-blue-100 text-blue-700 border border-blue-200'
                : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'
              }
            `}
          >
            {filter.label}
            {filter.count > 0 && (
              <span className={`
                ml-2 px-2 py-0.5 rounded-full text-xs
                ${selectedFilter === filter.key
                  ? 'bg-blue-200 text-blue-800'
                  : 'bg-slate-200 text-slate-700'
                }
              `}>
                {filter.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Activity List */}
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {filteredActivities.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-4xl mb-2">📭</div>
            <p className="text-slate-500">No recent activities</p>
          </div>
        ) : (
          filteredActivities.map((activity, index) => (
            <div
              key={activity.id}
              className="flex items-start space-x-4 p-4 rounded-xl bg-slate-50 hover:bg-slate-100 transition-all duration-200 cursor-pointer group"
              style={{
                animationDelay: `${index * 100}ms`,
                animation: 'slideInLeft 0.4s ease-out forwards'
              }}
            >
              <div className={`
                w-10 h-10 rounded-lg border flex items-center justify-center
                ${getActivityColor(activity.type)}
                group-hover:scale-110 transition-transform duration-200
              `}>
                <span className="text-lg">{getActivityIcon(activity.type)}</span>
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium text-slate-900 truncate">
                    {activity.title}
                  </h3>
                  <span className="text-xs text-slate-500 ml-2 whitespace-nowrap">
                    {formatTimestamp(activity.timestamp)}
                  </span>
                </div>
                
                <p className="text-sm text-slate-600 mt-1 line-clamp-2">
                  {activity.description}
                </p>
                
                {activity.patient && (
                  <div className="flex items-center mt-2">
                    <span className="text-xs text-slate-500">Patient:</span>
                    <span className="text-xs text-slate-700 ml-1 font-medium">
                      {activity.patient}
                    </span>
                  </div>
                )}
              </div>
              
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <button className="w-6 h-6 rounded-full bg-white shadow-sm flex items-center justify-center hover:bg-slate-50">
                  <span className="text-slate-400 text-xs">→</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {filteredActivities.length > 0 && (
        <div className="mt-6 pt-4 border-t border-slate-100">
          <button className="w-full text-center text-sm text-slate-500 hover:text-slate-700 transition-colors duration-200">
            View all activity →
          </button>
        </div>
      )}

      <style jsx>{`
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
}
