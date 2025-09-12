'use client';

import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { useToast } from '@/components/ui/Toast';
import ScheduleAppointmentModal from '@/components/modals/ScheduleAppointmentModal';
import {
  PlusIcon,
  CalendarIcon,
  ClockIcon,
  UserIcon,
  CheckIcon,
  XIcon
} from '@/components/ui/Icons';

interface CalendarEvent {
  id: string;
  title: string;
  time: string;
  type: 'appointment' | 'follow-up' | 'consultation';
  patient?: string;
  status: 'scheduled' | 'completed' | 'cancelled';
}

const mockEvents: CalendarEvent[] = [
  {
    id: '1',
    title: 'Initial Consultation',
    time: '09:00',
    type: 'consultation',
    patient: 'Sarah Johnson',
    status: 'scheduled',
  },
  {
    id: '2',
    title: 'Diet Plan Follow-up',
    time: '10:30',
    type: 'follow-up',
    patient: 'Michael Chen',
    status: 'scheduled',
  },
  {
    id: '3',
    title: 'Nutrition Assessment',
    time: '14:00',
    type: 'appointment',
    patient: 'Emily Davis',
    status: 'scheduled',
  },
];

export default function CalendarPage() {
  const { addToast } = useToast();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<'month' | 'week' | 'day'>('month');
  const [events, setEvents] = useState<CalendarEvent[]>(mockEvents);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const currentMonth = selectedDate.getMonth();
  const currentYear = selectedDate.getFullYear();
  const today = new Date();

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('authToken');
      const response = await fetch('http://localhost:5001/api/appointments', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        setEvents(data.data || mockEvents);
      }
    } catch (error) {
      console.error('Error fetching appointments:', error);
      setEvents(mockEvents);
    } finally {
      setLoading(false);
    }
  };

  const handleScheduleAppointment = () => {
    setShowScheduleModal(true);
  };

  const handleAppointmentCreated = (newAppointment: any) => {
    const calendarEvent: CalendarEvent = {
      id: newAppointment.id || Date.now().toString(),
      title: newAppointment.type || 'Appointment',
      time: new Date(newAppointment.date).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
      }),
      type: newAppointment.type || 'appointment',
      patient: newAppointment.patient_name,
      status: 'scheduled'
    };

    setEvents(prev => [...prev, calendarEvent]);
    addToast({
      type: 'success',
      title: 'Appointment Scheduled',
      message: `Appointment with ${newAppointment.patient_name} has been scheduled.`
    });
  };

  const handleStatusChange = (eventId: string, newStatus: 'completed' | 'cancelled') => {
    setEvents(prev => prev.map(event =>
      event.id === eventId ? { ...event, status: newStatus } : event
    ));

    addToast({
      type: 'success',
      title: 'Appointment Updated',
      message: `Appointment has been marked as ${newStatus}.`
    });
  };

  // Generate calendar days
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1);
  const lastDayOfMonth = new Date(currentYear, currentMonth + 1, 0);
  const firstDayOfWeek = firstDayOfMonth.getDay();
  const daysInMonth = lastDayOfMonth.getDate();

  const calendarDays = [];
  
  // Add empty cells for days before the first day of the month
  for (let i = 0; i < firstDayOfWeek; i++) {
    calendarDays.push(null);
  }
  
  // Add days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const navigateMonth = (direction: 'prev' | 'next') => {
    const newDate = new Date(selectedDate);
    if (direction === 'prev') {
      newDate.setMonth(currentMonth - 1);
    } else {
      newDate.setMonth(currentMonth + 1);
    }
    setSelectedDate(newDate);
  };

  const getEventTypeColor = (type: CalendarEvent['type']) => {
    switch (type) {
      case 'consultation':
        return 'bg-primary-100 text-primary-700 border-primary-200';
      case 'follow-up':
        return 'bg-secondary-100 text-secondary-700 border-secondary-200';
      case 'appointment':
        return 'bg-accent-100 text-accent-700 border-accent-200';
      default:
        return 'bg-neutral-100 text-neutral-700 border-neutral-200';
    }
  };

  return (
    <DashboardLayout>
      <div className="p-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">
              Calendar
            </h1>
            <p className="text-slate-600">
              Manage appointments and schedule consultations
            </p>
          </div>

          <button
            onClick={handleScheduleAppointment}
            className="bg-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2 shadow-sm"
          >
            <PlusIcon size={20} />
            <span>Schedule Appointment</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Calendar */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-soft p-6">
              {/* Calendar Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <h2 className="text-xl font-semibold text-text-primary">
                    {monthNames[currentMonth]} {currentYear}
                  </h2>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => navigateMonth('prev')}
                      className="p-2 hover:bg-neutral-100 rounded-lg transition-colors"
                    >
                      <span className="text-text-secondary">◀️</span>
                    </button>
                    <button
                      onClick={() => navigateMonth('next')}
                      className="p-2 hover:bg-neutral-100 rounded-lg transition-colors"
                    >
                      <span className="text-text-secondary">▶️</span>
                    </button>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  {(['month', 'week', 'day'] as const).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => setViewMode(mode)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        viewMode === mode
                          ? 'bg-primary-100 text-primary-700'
                          : 'text-text-secondary hover:bg-neutral-100'
                      }`}
                    >
                      {mode.charAt(0).toUpperCase() + mode.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-1 mb-4">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                  <div key={day} className="p-3 text-center text-sm font-medium text-text-tertiary">
                    {day}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1">
                {calendarDays.map((day, index) => {
                  const isToday = day === today.getDate() && 
                                 currentMonth === today.getMonth() && 
                                 currentYear === today.getFullYear();
                  
                  return (
                    <div
                      key={index}
                      className={`min-h-[100px] p-2 border border-border-light rounded-lg ${
                        day ? 'hover:bg-neutral-50 cursor-pointer' : ''
                      } ${isToday ? 'bg-primary-50 border-primary-200' : ''}`}
                    >
                      {day && (
                        <>
                          <div className={`text-sm font-medium mb-1 ${
                            isToday ? 'text-primary-700' : 'text-text-primary'
                          }`}>
                            {day}
                          </div>
                          {/* Sample events for today */}
                          {isToday && (
                            <div className="space-y-1">
                              <div className="text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded truncate">
                                9:00 AM - Consultation
                              </div>
                              <div className="text-xs bg-secondary-100 text-secondary-700 px-2 py-1 rounded truncate">
                                2:00 PM - Follow-up
                              </div>
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Today's Schedule */}
          <div className="space-y-6">
            {/* Today's Appointments */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center space-x-2">
                <CalendarIcon className="text-blue-600" size={20} />
                <span>Today's Schedule</span>
              </h3>
              <div className="space-y-3">
                {events.length === 0 ? (
                  <div className="text-center py-8">
                    <CalendarIcon className="mx-auto text-slate-400 mb-3" size={32} />
                    <p className="text-slate-600 text-sm">No appointments scheduled for today</p>
                    <button
                      onClick={handleScheduleAppointment}
                      className="mt-3 text-blue-600 text-sm font-medium hover:text-blue-700"
                    >
                      Schedule your first appointment
                    </button>
                  </div>
                ) : (
                  events.map((event) => (
                    <div
                      key={event.id}
                      className="p-4 rounded-xl border border-slate-200 hover:shadow-sm transition-shadow duration-200"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <ClockIcon className="text-slate-500" size={16} />
                            <span className="text-sm font-medium text-slate-900">{event.time}</span>
                            <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                              event.status === 'scheduled' ? 'bg-blue-100 text-blue-800' :
                              event.status === 'completed' ? 'bg-green-100 text-green-800' :
                              'bg-red-100 text-red-800'
                            }`}>
                              {event.status}
                            </span>
                          </div>
                          <h4 className="font-medium text-slate-900 mb-1">{event.title}</h4>
                          {event.patient && (
                            <div className="flex items-center space-x-1">
                              <UserIcon className="text-slate-400" size={14} />
                              <p className="text-sm text-slate-600">{event.patient}</p>
                            </div>
                          )}
                        </div>

                        {event.status === 'scheduled' && (
                          <div className="flex items-center space-x-1 ml-3">
                            <button
                              onClick={() => handleStatusChange(event.id, 'completed')}
                              className="p-1 text-green-600 hover:text-green-700 hover:bg-green-50 rounded transition-colors duration-200"
                              title="Mark as completed"
                            >
                              <CheckIcon size={16} />
                            </button>
                            <button
                              onClick={() => handleStatusChange(event.id, 'cancelled')}
                              className="p-1 text-red-600 hover:text-red-700 hover:bg-red-50 rounded transition-colors duration-200"
                              title="Cancel appointment"
                            >
                              <XIcon size={16} />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">
                Quick Actions
              </h3>
              <div className="space-y-3">
                <button
                  onClick={handleScheduleAppointment}
                  className="w-full bg-blue-600 text-white py-3 px-4 rounded-xl font-medium hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center space-x-2"
                >
                  <PlusIcon size={18} />
                  <span>Schedule Appointment</span>
                </button>
                <button
                  onClick={() => window.location.href = '/patients'}
                  className="w-full bg-slate-100 text-slate-700 py-3 px-4 rounded-xl font-medium hover:bg-slate-200 transition-colors duration-200 flex items-center justify-center space-x-2"
                >
                  <UserIcon size={18} />
                  <span>View All Patients</span>
                </button>
                <button
                  onClick={() => addToast({ type: 'info', title: 'Export Schedule', message: 'Export functionality will be implemented soon.' })}
                  className="w-full bg-slate-100 text-slate-700 py-3 px-4 rounded-xl font-medium hover:bg-slate-200 transition-colors duration-200 flex items-center justify-center space-x-2"
                >
                  <CalendarIcon size={18} />
                  <span>Export Schedule</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Schedule Appointment Modal */}
      <ScheduleAppointmentModal
        isOpen={showScheduleModal}
        onClose={() => setShowScheduleModal(false)}
        onSuccess={handleAppointmentCreated}
      />
    </DashboardLayout>
  );
}
