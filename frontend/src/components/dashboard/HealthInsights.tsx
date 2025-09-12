'use client';

import { useState, useEffect } from 'react';

interface Insight {
  id: string;
  title: string;
  description: string;
  type: 'recommendation' | 'alert' | 'trend' | 'achievement';
  priority: 'high' | 'medium' | 'low';
  icon: string;
  action?: string;
}

export default function HealthInsights() {
  const [insights, setInsights] = useState<Insight[]>([]);
  const [selectedInsight, setSelectedInsight] = useState<string | null>(null);

  useEffect(() => {
    // Mock insights data - in real app, fetch from API
    setInsights([
      {
        id: '1',
        title: 'Seasonal Adjustment Needed',
        description: 'Winter season approaching - consider increasing warm, grounding foods for Vata patients',
        type: 'recommendation',
        priority: 'high',
        icon: '🍂',
        action: 'Update diet charts'
      },
      {
        id: '2',
        title: 'High Patient Compliance',
        description: 'Your patients show 87% adherence to prescribed diets - excellent work!',
        type: 'achievement',
        priority: 'low',
        icon: '🎉',
        action: 'View details'
      },
      {
        id: '3',
        title: 'BMI Trend Alert',
        description: '3 patients showing concerning weight gain patterns this month',
        type: 'alert',
        priority: 'medium',
        icon: '⚠️',
        action: 'Review patients'
      },
      {
        id: '4',
        title: 'Dosha Imbalance Pattern',
        description: 'Increased Pitta imbalance cases - consider cooling foods and stress management',
        type: 'trend',
        priority: 'medium',
        icon: '🔥',
        action: 'Adjust protocols'
      }
    ]);
  }, []);

  const getInsightColor = (type: string, priority: string) => {
    const colors = {
      recommendation: {
        high: 'bg-blue-50 border-blue-200 text-blue-700',
        medium: 'bg-blue-50 border-blue-200 text-blue-600',
        low: 'bg-blue-50 border-blue-200 text-blue-500'
      },
      alert: {
        high: 'bg-red-50 border-red-200 text-red-700',
        medium: 'bg-red-50 border-red-200 text-red-600',
        low: 'bg-red-50 border-red-200 text-red-500'
      },
      trend: {
        high: 'bg-purple-50 border-purple-200 text-purple-700',
        medium: 'bg-purple-50 border-purple-200 text-purple-600',
        low: 'bg-purple-50 border-purple-200 text-purple-500'
      },
      achievement: {
        high: 'bg-green-50 border-green-200 text-green-700',
        medium: 'bg-green-50 border-green-200 text-green-600',
        low: 'bg-green-50 border-green-200 text-green-500'
      }
    };
    return colors[type as keyof typeof colors]?.[priority as keyof typeof colors.recommendation] || 'bg-gray-50 border-gray-200 text-gray-600';
  };

  const getPriorityIndicator = (priority: string) => {
    const indicators = {
      high: '🔴',
      medium: '🟡',
      low: '🟢'
    };
    return indicators[priority as keyof typeof indicators];
  };

  const handleInsightAction = (insight: Insight) => {
    console.log(`Taking action for insight: ${insight.id}`);
    // In a real app, this would navigate to relevant page or trigger action
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-slate-900">Health Insights</h2>
        <div className="flex items-center space-x-2">
          <span className="bg-purple-100 text-purple-700 text-xs px-2 py-1 rounded-full font-medium">
            {insights.length}
          </span>
          <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-pink-500 rounded-lg flex items-center justify-center">
            <span className="text-white text-sm">💡</span>
          </div>
        </div>
      </div>

      <div className="space-y-4 max-h-80 overflow-y-auto">
        {insights.map((insight, index) => (
          <div
            key={insight.id}
            className={`
              p-4 rounded-xl border transition-all duration-200 cursor-pointer
              ${getInsightColor(insight.type, insight.priority)}
              hover:shadow-sm
            `}
            onClick={() => setSelectedInsight(
              selectedInsight === insight.id ? null : insight.id
            )}
            style={{
              animationDelay: `${index * 150}ms`,
              animation: 'fadeInUp 0.5s ease-out forwards'
            }}
          >
            <div className="flex items-start space-x-3">
              <div className="flex items-center space-x-2">
                <span className="text-2xl">{insight.icon}</span>
                <span className="text-xs">{getPriorityIndicator(insight.priority)}</span>
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium text-slate-900 truncate">
                    {insight.title}
                  </h3>
                  <span className="text-xs text-slate-500 capitalize ml-2">
                    {insight.type}
                  </span>
                </div>
                
                <p className="text-sm text-slate-600 mt-1 line-clamp-2">
                  {insight.description}
                </p>
                
                {selectedInsight === insight.id && insight.action && (
                  <div className="mt-3 pt-3 border-t border-current border-opacity-20">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleInsightAction(insight);
                      }}
                      className="inline-flex items-center space-x-2 text-sm font-medium hover:underline"
                    >
                      <span>{insight.action}</span>
                      <span>→</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* AI-Powered Insights Footer */}
      <div className="mt-6 pt-4 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-xs text-slate-500">Powered by</span>
            <div className="flex items-center space-x-1">
              <span className="text-sm">🤖</span>
              <span className="text-xs font-medium text-slate-700">AI Analytics</span>
            </div>
          </div>
          <button className="text-sm text-slate-500 hover:text-slate-700 transition-colors duration-200">
            View all insights →
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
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
