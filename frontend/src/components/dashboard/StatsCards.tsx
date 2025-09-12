'use client';

import { useState, useEffect } from 'react';

interface StatsCardsProps {
  stats: {
    totalPatients: number;
    activeDietCharts: number;
    todayAppointments: number;
    pendingReviews: number;
  };
}

interface StatCard {
  title: string;
  value: number;
  icon: string;
  change: number;
  changeType: 'increase' | 'decrease' | 'neutral';
  color: 'blue' | 'green' | 'amber' | 'purple';
}

export default function StatsCards({ stats }: StatsCardsProps) {
  const [animatedStats, setAnimatedStats] = useState({
    totalPatients: 0,
    activeDietCharts: 0,
    todayAppointments: 0,
    pendingReviews: 0,
  });

  // Animate numbers on mount
  useEffect(() => {
    const duration = 1000; // 1 second
    const steps = 60; // 60 FPS
    const stepDuration = duration / steps;

    const animate = (key: keyof typeof stats, target: number) => {
      let current = 0;
      const increment = target / steps;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        setAnimatedStats(prev => ({ ...prev, [key]: Math.floor(current) }));
      }, stepDuration);
    };

    // Stagger animations
    setTimeout(() => animate('totalPatients', stats.totalPatients), 0);
    setTimeout(() => animate('activeDietCharts', stats.activeDietCharts), 200);
    setTimeout(() => animate('todayAppointments', stats.todayAppointments), 400);
    setTimeout(() => animate('pendingReviews', stats.pendingReviews), 600);
  }, [stats]);

  const statCards: StatCard[] = [
    {
      title: 'Total Patients',
      value: animatedStats.totalPatients,
      icon: '👥',
      change: 12,
      changeType: 'increase',
      color: 'blue'
    },
    {
      title: 'Active Diet Charts',
      value: animatedStats.activeDietCharts,
      icon: '📋',
      change: 8,
      changeType: 'increase',
      color: 'green'
    },
    {
      title: 'Today\'s Appointments',
      value: animatedStats.todayAppointments,
      icon: '📅',
      change: 2,
      changeType: 'increase',
      color: 'amber'
    },
    {
      title: 'Pending Reviews',
      value: animatedStats.pendingReviews,
      icon: '⏳',
      change: -3,
      changeType: 'decrease',
      color: 'purple'
    }
  ];

  const getCardStyles = (color: string) => {
    const styles = {
      blue: 'bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 hover:from-blue-100 hover:to-blue-150',
      green: 'bg-gradient-to-br from-green-50 to-green-100 border-green-200 hover:from-green-100 hover:to-green-150',
      amber: 'bg-gradient-to-br from-amber-50 to-amber-100 border-amber-200 hover:from-amber-100 hover:to-amber-150',
      purple: 'bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200 hover:from-purple-100 hover:to-purple-150'
    };
    return styles[color as keyof typeof styles];
  };

  const getChangeStyles = (changeType: string) => {
    const styles = {
      increase: 'text-green-600 bg-green-100',
      decrease: 'text-red-600 bg-red-100',
      neutral: 'text-gray-600 bg-gray-100'
    };
    return styles[changeType as keyof typeof styles];
  };

  const getChangeIcon = (changeType: string) => {
    const icons = {
      increase: '↗️',
      decrease: '↘️',
      neutral: '➡️'
    };
    return icons[changeType as keyof typeof icons];
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statCards.map((card, index) => (
        <div
          key={card.title}
          className={`
            ${getCardStyles(card.color)}
            p-6 rounded-2xl border transition-all duration-300 
            hover:shadow-lg hover:scale-105 cursor-pointer
            transform-gpu
          `}
          style={{
            animationDelay: `${index * 100}ms`,
            animation: 'slideInUp 0.6s ease-out forwards'
          }}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="text-3xl">{card.icon}</div>
            <div className={`
              ${getChangeStyles(card.changeType)}
              px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1
            `}>
              <span>{getChangeIcon(card.changeType)}</span>
              <span>{Math.abs(card.change)}</span>
            </div>
          </div>
          
          <div className="space-y-1">
            <h3 className="text-slate-600 text-sm font-medium">
              {card.title}
            </h3>
            <p className="text-3xl font-bold text-slate-900">
              {card.value.toLocaleString()}
            </p>
          </div>
          
          <div className="mt-4 text-xs text-slate-500">
            vs last month
          </div>
        </div>
      ))}
      
      <style jsx>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
