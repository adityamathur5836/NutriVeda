'use client';

import { useState } from 'react';

interface Appointment {
  id: string;
  patient_name: string;
  time: string;
  type: string;
  status: 'confirmed' | 'pending' | 'cancelled';
}

interface UpcomingAppointmentsProps {
  appointments: Appointment[];
}

export default function UpcomingAppointments({ appointments }: UpcomingAppointmentsProps) {
  const [selectedAppointment, setSelectedAppointment] = useState<string | null>(null);

  const getStatusColor = (status: string) => {
    const colors = {
      confirmed: 'bg-green-100 text-green-700 border-green-200',
      pending: 'bg-amber-100 text-amber-700 border-amber-200',
      cancelled: 'bg-red-100 text-red-700 border-red-200'
    };
    return colors[status as keyof typeof colors];
  };

  const getStatusIcon = (status: string) => {
    const icons = {
      confirmed: '✅',
      pending: '⏳',
      cancelled: '❌'
    };
    return icons[status as keyof typeof icons];
  };

  const getTypeIcon = (type: string) => {
    const icons: { [key: string]: string } = {
      'Initial Consultation': '🩺',
      'Follow-up': '🔄',
      'Diet Review': '📋',
      'Check-up': '👀',
      'Emergency': '🚨'
    };
    return icons[type] || '📅';
  };

  const formatTime = (time: string) => {
    // In a real app, you'd use proper date formatting
    return time;
  };

  const handleAppointmentAction = (appointmentId: string, action: 'confirm' | 'reschedule' | 'cancel') => {
    console.log(`${action} appointment ${appointmentId}`);
    // In a real app, this would make an API call
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-slate-900">Today's Appointments</h2>
        <div className="flex items-center space-x-2">
          <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full font-medium">
            {appointments.length}
          </span>
          <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-lg flex items-center justify-center">
            <span className="text-white text-sm">📅</span>
          </div>
        </div>
      </div>

      <div className="space-y-4 max-h-96 overflow-y-auto">
        {appointments.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-4xl mb-2">🗓️</div>
            <p className="text-slate-500">No appointments today</p>
            <button className="mt-3 text-blue-600 hover:text-blue-700 text-sm font-medium">
              Schedule new appointment
            </button>
          </div>
        ) : (
          appointments.map((appointment, index) => (
            <div
              key={appointment.id}
              className={`
                p-4 rounded-xl border transition-all duration-200 cursor-pointer
                ${selectedAppointment === appointment.id
                  ? 'bg-blue-50 border-blue-200 shadow-sm'
                  : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                }
              `}
              onClick={() => setSelectedAppointment(
                selectedAppointment === appointment.id ? null : appointment.id
              )}
              style={{
                animationDelay: `${index * 100}ms`,
                animation: 'slideInRight 0.4s ease-out forwards'
              }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="text-2xl">
                    {getTypeIcon(appointment.type)}
                  </div>
                  <div>
                    <h3 className="font-medium text-slate-900">
                      {appointment.patient_name}
                    </h3>
                    <p className="text-sm text-slate-600">
                      {appointment.type}
                    </p>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-lg font-semibold text-slate-900">
                    {formatTime(appointment.time)}
                  </div>
                  <div className={`
                    inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium border
                    ${getStatusColor(appointment.status)}
                  `}>
                    <span>{getStatusIcon(appointment.status)}</span>
                    <span className="capitalize">{appointment.status}</span>
                  </div>
                </div>
              </div>

              {/* Expanded Actions */}
              {selectedAppointment === appointment.id && (
                <div className="mt-4 pt-4 border-t border-slate-200">
                  <div className="flex items-center justify-between">
                    <div className="flex space-x-2">
                      {appointment.status === 'pending' && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAppointmentAction(appointment.id, 'confirm');
                          }}
                          className="px-3 py-1 bg-green-100 text-green-700 rounded-lg text-xs font-medium hover:bg-green-200 transition-colors"
                        >
                          ✅ Confirm
                        </button>
                      )}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAppointmentAction(appointment.id, 'reschedule');
                        }}
                        className="px-3 py-1 bg-blue-100 text-blue-700 rounded-lg text-xs font-medium hover:bg-blue-200 transition-colors"
                      >
                        📅 Reschedule
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAppointmentAction(appointment.id, 'cancel');
                        }}
                        className="px-3 py-1 bg-red-100 text-red-700 rounded-lg text-xs font-medium hover:bg-red-200 transition-colors"
                      >
                        ❌ Cancel
                      </button>
                    </div>
                    
                    <button className="text-slate-400 hover:text-slate-600 transition-colors">
                      <span className="text-sm">📝</span>
                    </button>
                  </div>
                  
                  <div className="mt-3 text-xs text-slate-600">
                    <p>📞 Contact: +91 98765 43210</p>
                    <p>📧 Email: patient@example.com</p>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {appointments.length > 0 && (
        <div className="mt-6 pt-4 border-t border-slate-100">
          <div className="flex items-center justify-between">
            <button className="text-sm text-slate-500 hover:text-slate-700 transition-colors duration-200">
              View all appointments →
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors duration-200">
              + New Appointment
            </button>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
}
