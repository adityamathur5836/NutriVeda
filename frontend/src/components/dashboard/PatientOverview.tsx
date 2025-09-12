'use client';

import { useState, useEffect } from 'react';

interface PatientOverviewProps {
  metrics: {
    patientCompliance: number;
    averageBMI: number;
    doshaDistribution: {
      vata: number;
      pitta: number;
      kapha: number;
    };
  };
}

export default function PatientOverview({ metrics }: PatientOverviewProps) {
  const [animatedMetrics, setAnimatedMetrics] = useState({
    patientCompliance: 0,
    averageBMI: 0,
    doshaDistribution: {
      vata: 0,
      pitta: 0,
      kapha: 0,
    },
  });

  // Animate metrics on mount
  useEffect(() => {
    const duration = 1500;
    const steps = 60;
    const stepDuration = duration / steps;

    const animateValue = (
      key: string,
      target: number,
      isNested = false,
      nestedKey?: string
    ) => {
      let current = 0;
      const increment = target / steps;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }

        if (isNested && nestedKey) {
          setAnimatedMetrics(prev => ({
            ...prev,
            doshaDistribution: {
              ...prev.doshaDistribution,
              [nestedKey]: Math.floor(current)
            }
          }));
        } else {
          setAnimatedMetrics(prev => ({
            ...prev,
            [key]: key === 'averageBMI' ? Number(current.toFixed(1)) : Math.floor(current)
          }));
        }
      }, stepDuration);
    };

    setTimeout(() => animateValue('patientCompliance', metrics.patientCompliance), 0);
    setTimeout(() => animateValue('averageBMI', metrics.averageBMI), 200);
    setTimeout(() => animateValue('doshaDistribution', metrics.doshaDistribution.vata, true, 'vata'), 400);
    setTimeout(() => animateValue('doshaDistribution', metrics.doshaDistribution.pitta, true, 'pitta'), 600);
    setTimeout(() => animateValue('doshaDistribution', metrics.doshaDistribution.kapha, true, 'kapha'), 800);
  }, [metrics]);

  const getDoshaColor = (dosha: string) => {
    const colors = {
      vata: 'from-blue-400 to-blue-600',
      pitta: 'from-red-400 to-red-600',
      kapha: 'from-green-400 to-green-600'
    };
    return colors[dosha as keyof typeof colors];
  };

  const getDoshaDescription = (dosha: string) => {
    const descriptions = {
      vata: 'Air & Space - Movement & Creativity',
      pitta: 'Fire & Water - Metabolism & Transformation',
      kapha: 'Earth & Water - Structure & Stability'
    };
    return descriptions[dosha as keyof typeof descriptions];
  };

  const getComplianceColor = (compliance: number) => {
    if (compliance >= 80) return 'text-green-600 bg-green-100';
    if (compliance >= 60) return 'text-amber-600 bg-amber-100';
    return 'text-red-600 bg-red-100';
  };

  const getBMIStatus = (bmi: number) => {
    if (bmi < 18.5) return { status: 'Underweight', color: 'text-blue-600 bg-blue-100' };
    if (bmi < 25) return { status: 'Normal', color: 'text-green-600 bg-green-100' };
    if (bmi < 30) return { status: 'Overweight', color: 'text-amber-600 bg-amber-100' };
    return { status: 'Obese', color: 'text-red-600 bg-red-100' };
  };

  const bmiStatus = getBMIStatus(animatedMetrics.averageBMI);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-slate-900">Patient Overview</h2>
        <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-pink-500 rounded-lg flex items-center justify-center">
          <span className="text-white text-sm">👥</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Health Metrics */}
        <div className="space-y-6">
          {/* Patient Compliance */}
          <div className="bg-slate-50 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-medium text-slate-900">Patient Compliance</h3>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getComplianceColor(animatedMetrics.patientCompliance)}`}>
                {animatedMetrics.patientCompliance}%
              </span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-green-400 to-green-600 h-3 rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${animatedMetrics.patientCompliance}%` }}
              ></div>
            </div>
            <p className="text-xs text-slate-600 mt-2">
              Average adherence to prescribed diet plans
            </p>
          </div>

          {/* Average BMI */}
          <div className="bg-slate-50 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-medium text-slate-900">Average BMI</h3>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${bmiStatus.color}`}>
                {bmiStatus.status}
              </span>
            </div>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-bold text-slate-900">
                {animatedMetrics.averageBMI}
              </span>
              <span className="text-sm text-slate-600">kg/m²</span>
            </div>
            <p className="text-xs text-slate-600 mt-2">
              Body Mass Index across all patients
            </p>
          </div>
        </div>

        {/* Dosha Distribution */}
        <div className="bg-slate-50 rounded-xl p-4">
          <h3 className="font-medium text-slate-900 mb-4">Dosha Distribution</h3>
          <div className="space-y-4">
            {Object.entries(animatedMetrics.doshaDistribution).map(([dosha, percentage]) => (
              <div key={dosha} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${getDoshaColor(dosha)}`}></div>
                    <span className="font-medium text-slate-900 capitalize">{dosha}</span>
                  </div>
                  <span className="text-sm font-medium text-slate-700">{percentage}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div
                    className={`bg-gradient-to-r ${getDoshaColor(dosha)} h-2 rounded-full transition-all duration-1000 ease-out`}
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
                <p className="text-xs text-slate-600">
                  {getDoshaDescription(dosha)}
                </p>
              </div>
            ))}
          </div>
          
          <div className="mt-4 pt-4 border-t border-slate-200">
            <p className="text-xs text-slate-600">
              Constitutional distribution among your patients helps tailor treatment approaches
            </p>
          </div>
        </div>
      </div>

      {/* Additional Insights */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-blue-600">🎯</span>
            <span className="text-sm font-medium text-blue-900">Treatment Success</span>
          </div>
          <p className="text-2xl font-bold text-blue-900">87%</p>
          <p className="text-xs text-blue-700">Patients showing improvement</p>
        </div>

        <div className="bg-green-50 rounded-lg p-4 border border-green-100">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-green-600">📈</span>
            <span className="text-sm font-medium text-green-900">Monthly Growth</span>
          </div>
          <p className="text-2xl font-bold text-green-900">+12</p>
          <p className="text-xs text-green-700">New patients this month</p>
        </div>

        <div className="bg-amber-50 rounded-lg p-4 border border-amber-100">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-amber-600">⭐</span>
            <span className="text-sm font-medium text-amber-900">Satisfaction</span>
          </div>
          <p className="text-2xl font-bold text-amber-900">4.8</p>
          <p className="text-xs text-amber-700">Average patient rating</p>
        </div>
      </div>
    </div>
  );
}
