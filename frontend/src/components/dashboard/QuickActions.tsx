'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import NewPatientModal from '@/components/modals/NewPatientModal';
import CreateDietChartModal from '@/components/modals/CreateDietChartModal';
import ScheduleAppointmentModal from '@/components/modals/ScheduleAppointmentModal';

interface QuickAction {
  title: string;
  description: string;
  icon: string;
  action: 'modal' | 'navigate';
  target: string;
  color: 'blue' | 'green' | 'amber' | 'purple' | 'rose';
  badge?: string;
}

export default function QuickActions() {
  const router = useRouter();
  const [hoveredAction, setHoveredAction] = useState<string | null>(null);
  const [showNewPatientModal, setShowNewPatientModal] = useState(false);
  const [showCreateDietModal, setShowCreateDietModal] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);

  const quickActions: QuickAction[] = [
    {
      title: 'New Patient',
      description: 'Register a new patient',
      icon: '👤',
      action: 'modal',
      target: 'new-patient',
      color: 'blue'
    },
    {
      title: 'Create Diet Chart',
      description: 'Design personalized diet plan',
      icon: '📋',
      action: 'modal',
      target: 'create-diet',
      color: 'green'
    },
    {
      title: 'Schedule Appointment',
      description: 'Book patient consultation',
      icon: '📅',
      action: 'modal',
      target: 'schedule',
      color: 'amber'
    },
    {
      title: 'Food Database',
      description: 'Browse Ayurvedic foods',
      icon: '🥗',
      action: 'navigate',
      target: '/foods',
      color: 'purple'
    },
    {
      title: 'Patient Messages',
      description: 'Check patient communications',
      icon: '💬',
      action: 'navigate',
      target: '/messages',
      color: 'rose',
      badge: '3'
    },
    {
      title: 'Health Insights',
      description: 'View analytics & reports',
      icon: '📊',
      action: 'navigate',
      target: '/health-insights',
      color: 'blue'
    }
  ];

  const getColorStyles = (color: string, isHovered: boolean) => {
    const baseStyles = {
      blue: {
        bg: isHovered ? 'bg-blue-100' : 'bg-blue-50',
        border: 'border-blue-200',
        icon: 'text-blue-600',
        title: 'text-blue-900',
        desc: 'text-blue-700'
      },
      green: {
        bg: isHovered ? 'bg-green-100' : 'bg-green-50',
        border: 'border-green-200',
        icon: 'text-green-600',
        title: 'text-green-900',
        desc: 'text-green-700'
      },
      amber: {
        bg: isHovered ? 'bg-amber-100' : 'bg-amber-50',
        border: 'border-amber-200',
        icon: 'text-amber-600',
        title: 'text-amber-900',
        desc: 'text-amber-700'
      },
      purple: {
        bg: isHovered ? 'bg-purple-100' : 'bg-purple-50',
        border: 'border-purple-200',
        icon: 'text-purple-600',
        title: 'text-purple-900',
        desc: 'text-purple-700'
      },
      rose: {
        bg: isHovered ? 'bg-rose-100' : 'bg-rose-50',
        border: 'border-rose-200',
        icon: 'text-rose-600',
        title: 'text-rose-900',
        desc: 'text-rose-700'
      }
    };
    return baseStyles[color as keyof typeof baseStyles];
  };

  const handleActionClick = (action: QuickAction) => {
    if (action.action === 'modal') {
      switch (action.target) {
        case 'new-patient':
          setShowNewPatientModal(true);
          break;
        case 'create-diet':
          setShowCreateDietModal(true);
          break;
        case 'schedule':
          setShowScheduleModal(true);
          break;
      }
    } else {
      router.push(action.target);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-slate-900">Quick Actions</h2>
        <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center">
          <span className="text-white text-sm">⚡</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {quickActions.map((action, index) => {
          const isHovered = hoveredAction === action.title;
          const styles = getColorStyles(action.color, isHovered);
          
          return (
            <button
              key={action.title}
              onClick={() => handleActionClick(action)}
              onMouseEnter={() => setHoveredAction(action.title)}
              onMouseLeave={() => setHoveredAction(null)}
              className={`
                ${styles.bg} ${styles.border}
                p-4 rounded-xl border transition-all duration-300 ease-out
                hover:shadow-lg hover:scale-[1.02] hover:-translate-y-1 text-left
                transform-gpu group relative overflow-hidden
                animate-slide-up
              `}
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`
                    text-2xl transition-transform duration-200
                    ${isHovered ? 'scale-110' : 'scale-100'}
                  `}>
                    {action.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className={`${styles.title} font-medium text-sm`}>
                      {action.title}
                    </h3>
                    <p className={`${styles.desc} text-xs mt-1`}>
                      {action.description}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  {action.badge && (
                    <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                      {action.badge}
                    </span>
                  )}
                  <div className={`
                    w-6 h-6 rounded-full bg-white shadow-sm flex items-center justify-center
                    transition-transform duration-200
                    ${isHovered ? 'translate-x-1' : 'translate-x-0'}
                  `}>
                    <span className="text-slate-400 text-xs">→</span>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-6 pt-4 border-t border-slate-100">
        <button className="w-full text-center text-sm text-slate-500 hover:text-slate-700 transition-colors duration-200">
          View all actions →
        </button>
      </div>

      <style jsx>{`
        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>

      {/* Modals */}
      <NewPatientModal
        isOpen={showNewPatientModal}
        onClose={() => setShowNewPatientModal(false)}
        onSuccess={() => {
          setShowNewPatientModal(false);
          router.push('/patients');
        }}
      />

      <CreateDietChartModal
        isOpen={showCreateDietModal}
        onClose={() => setShowCreateDietModal(false)}
        onSuccess={() => {
          setShowCreateDietModal(false);
          router.push('/meal-plan');
        }}
      />

      <ScheduleAppointmentModal
        isOpen={showScheduleModal}
        onClose={() => setShowScheduleModal(false)}
        onSuccess={() => {
          setShowScheduleModal(false);
          router.push('/calendar');
        }}
      />
    </div>
  );
}
