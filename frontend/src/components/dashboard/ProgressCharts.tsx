'use client';

import { useState, useEffect } from 'react';

interface ChartData {
  month: string;
  patients: number;
  compliance: number;
  satisfaction: number;
}

export default function ProgressCharts() {
  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [selectedMetric, setSelectedMetric] = useState<'patients' | 'compliance' | 'satisfaction'>('patients');
  const [animationProgress, setAnimationProgress] = useState(0);

  useEffect(() => {
    // Mock chart data - in real app, fetch from API
    setChartData([
      { month: 'Jan', patients: 45, compliance: 72, satisfaction: 4.2 },
      { month: 'Feb', patients: 52, compliance: 75, satisfaction: 4.3 },
      { month: 'Mar', patients: 48, compliance: 78, satisfaction: 4.4 },
      { month: 'Apr', patients: 61, compliance: 82, satisfaction: 4.5 },
      { month: 'May', patients: 73, compliance: 85, satisfaction: 4.6 },
      { month: 'Jun', patients: 89, compliance: 87, satisfaction: 4.8 },
    ]);

    // Animate chart on mount
    const timer = setTimeout(() => {
      setAnimationProgress(100);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const getMaxValue = (metric: string) => {
    if (metric === 'satisfaction') return 5;
    if (metric === 'compliance') return 100;
    return Math.max(...chartData.map(d => d[metric as keyof ChartData] as number)) + 10;
  };

  const getMetricValue = (data: ChartData, metric: string) => {
    return data[metric as keyof ChartData] as number;
  };

  const getMetricColor = (metric: string) => {
    const colors = {
      patients: 'from-blue-400 to-blue-600',
      compliance: 'from-green-400 to-green-600',
      satisfaction: 'from-purple-400 to-purple-600'
    };
    return colors[metric as keyof typeof colors];
  };

  const getMetricIcon = (metric: string) => {
    const icons = {
      patients: '👥',
      compliance: '📈',
      satisfaction: '⭐'
    };
    return icons[metric as keyof typeof icons];
  };

  const getMetricLabel = (metric: string) => {
    const labels = {
      patients: 'New Patients',
      compliance: 'Diet Compliance (%)',
      satisfaction: 'Patient Satisfaction'
    };
    return labels[metric as keyof typeof labels];
  };

  const calculateTrend = (metric: string) => {
    if (chartData.length < 2) return { value: 0, direction: 'neutral' };
    
    const current = getMetricValue(chartData[chartData.length - 1], metric);
    const previous = getMetricValue(chartData[chartData.length - 2], metric);
    const change = ((current - previous) / previous) * 100;
    
    return {
      value: Math.abs(change),
      direction: change > 0 ? 'up' : change < 0 ? 'down' : 'neutral'
    };
  };

  const trend = calculateTrend(selectedMetric);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-slate-900">Progress Analytics</h2>
        <div className="w-8 h-8 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-lg flex items-center justify-center">
          <span className="text-white text-sm">📊</span>
        </div>
      </div>

      {/* Metric Selector */}
      <div className="flex space-x-2 mb-6">
        {(['patients', 'compliance', 'satisfaction'] as const).map((metric) => (
          <button
            key={metric}
            onClick={() => setSelectedMetric(metric)}
            className={`
              flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
              ${selectedMetric === metric
                ? 'bg-blue-100 text-blue-700 border border-blue-200'
                : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'
              }
            `}
          >
            <span>{getMetricIcon(metric)}</span>
            <span>{getMetricLabel(metric)}</span>
          </button>
        ))}
      </div>

      {/* Chart */}
      <div className="relative">
        <div className="flex items-end justify-between h-64 mb-4">
          {chartData.map((data, index) => {
            const value = getMetricValue(data, selectedMetric);
            const maxValue = getMaxValue(selectedMetric);
            const height = (value / maxValue) * 100;
            
            return (
              <div key={data.month} className="flex flex-col items-center flex-1">
                <div className="relative w-full max-w-12 mx-2">
                  {/* Bar */}
                  <div
                    className={`
                      w-full bg-gradient-to-t ${getMetricColor(selectedMetric)} rounded-t-lg
                      transition-all duration-1000 ease-out
                    `}
                    style={{
                      height: `${(height * animationProgress) / 100}%`,
                      transitionDelay: `${index * 100}ms`
                    }}
                  />
                  
                  {/* Value Label */}
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
                    <span className="text-xs font-medium text-slate-700 bg-white px-2 py-1 rounded shadow-sm">
                      {selectedMetric === 'satisfaction' ? value.toFixed(1) : Math.round(value)}
                    </span>
                  </div>
                </div>
                
                {/* Month Label */}
                <span className="text-xs text-slate-600 mt-2 font-medium">
                  {data.month}
                </span>
              </div>
            );
          })}
        </div>

        {/* Trend Indicator */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-sm text-slate-600">Trend:</span>
            <div className={`
              flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium
              ${trend.direction === 'up' ? 'bg-green-100 text-green-700' :
                trend.direction === 'down' ? 'bg-red-100 text-red-700' :
                'bg-gray-100 text-gray-700'}
            `}>
              <span>
                {trend.direction === 'up' ? '↗️' : 
                 trend.direction === 'down' ? '↘️' : '➡️'}
              </span>
              <span>{trend.value.toFixed(1)}%</span>
            </div>
          </div>
          
          <div className="text-xs text-slate-500">
            Last 6 months
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="bg-blue-50 rounded-lg p-3 border border-blue-100">
          <div className="flex items-center space-x-2 mb-1">
            <span className="text-blue-600">📈</span>
            <span className="text-xs font-medium text-blue-900">Growth</span>
          </div>
          <p className="text-lg font-bold text-blue-900">+22%</p>
          <p className="text-xs text-blue-700">vs last quarter</p>
        </div>

        <div className="bg-green-50 rounded-lg p-3 border border-green-100">
          <div className="flex items-center space-x-2 mb-1">
            <span className="text-green-600">🎯</span>
            <span className="text-xs font-medium text-green-900">Target</span>
          </div>
          <p className="text-lg font-bold text-green-900">94%</p>
          <p className="text-xs text-green-700">goal achieved</p>
        </div>

        <div className="bg-purple-50 rounded-lg p-3 border border-purple-100">
          <div className="flex items-center space-x-2 mb-1">
            <span className="text-purple-600">🏆</span>
            <span className="text-xs font-medium text-purple-900">Rank</span>
          </div>
          <p className="text-lg font-bold text-purple-900">#3</p>
          <p className="text-xs text-purple-700">in region</p>
        </div>
      </div>
    </div>
  );
}
