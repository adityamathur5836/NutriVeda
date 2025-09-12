'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';

interface FoodEntry {
  id: string;
  patientId: string;
  patientName: string;
  date: string;
  meal: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  food: string;
  quantity: string;
  calories: number;
  notes?: string;
}

const mockEntries: FoodEntry[] = [
  {
    id: '1',
    patientId: 'p1',
    patientName: 'Sarah Johnson',
    date: '2024-01-15',
    meal: 'breakfast',
    food: 'Quinoa porridge with berries',
    quantity: '1 bowl',
    calories: 320,
    notes: 'Felt energized after eating',
  },
  {
    id: '2',
    patientId: 'p1',
    patientName: 'Sarah Johnson',
    date: '2024-01-15',
    meal: 'lunch',
    food: 'Grilled chicken salad',
    quantity: '1 plate',
    calories: 450,
  },
  {
    id: '3',
    patientId: 'p2',
    patientName: 'Michael Chen',
    date: '2024-01-15',
    meal: 'breakfast',
    food: 'Kitchari with ghee',
    quantity: '1 cup',
    calories: 280,
    notes: 'Good for digestion',
  },
];

export default function FoodDiaryPage() {
  const [entries, setEntries] = useState<FoodEntry[]>(mockEntries);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedPatient, setSelectedPatient] = useState<string>('all');

  const filteredEntries = entries.filter(entry => {
    const matchesDate = entry.date === selectedDate;
    const matchesPatient = selectedPatient === 'all' || entry.patientId === selectedPatient;
    return matchesDate && matchesPatient;
  });

  const getMealIcon = (meal: FoodEntry['meal']) => {
    switch (meal) {
      case 'breakfast':
        return '🌅';
      case 'lunch':
        return '☀️';
      case 'dinner':
        return '🌙';
      case 'snack':
        return '🍎';
      default:
        return '🍽️';
    }
  };

  const getMealColor = (meal: FoodEntry['meal']) => {
    switch (meal) {
      case 'breakfast':
        return 'bg-yellow-100 text-yellow-700';
      case 'lunch':
        return 'bg-orange-100 text-orange-700';
      case 'dinner':
        return 'bg-blue-100 text-blue-700';
      case 'snack':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-neutral-100 text-neutral-700';
    }
  };

  const totalCalories = filteredEntries.reduce((sum, entry) => sum + entry.calories, 0);

  return (
    <DashboardLayout>
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold text-text-primary mb-2">
            Food Diary
          </h1>
          <p className="text-text-secondary">
            Track patient food intake and monitor dietary compliance
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-soft p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Date
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-4 py-3 border border-border-light rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-200"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Patient
              </label>
              <select
                value={selectedPatient}
                onChange={(e) => setSelectedPatient(e.target.value)}
                className="w-full px-4 py-3 border border-border-light rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-200"
              >
                <option value="all">All Patients</option>
                <option value="p1">Sarah Johnson</option>
                <option value="p2">Michael Chen</option>
                <option value="p3">Emily Davis</option>
              </select>
            </div>
            
            <div className="flex items-end">
              <button className="w-full bg-primary-500 text-white py-3 rounded-xl font-medium hover:bg-primary-600 transition-colors">
                Add Entry
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Food Entries */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-soft p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-text-primary">
                  Food Entries - {new Date(selectedDate).toLocaleDateString()}
                </h2>
                <span className="text-sm text-text-secondary">
                  Total: {totalCalories} calories
                </span>
              </div>

              {filteredEntries.length > 0 ? (
                <div className="space-y-4">
                  {filteredEntries.map((entry) => (
                    <div
                      key={entry.id}
                      className="border border-border-light rounded-xl p-4 hover:bg-background-secondary transition-colors"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-3">
                          <div className={`p-2 rounded-lg ${getMealColor(entry.meal)}`}>
                            <span className="text-lg">{getMealIcon(entry.meal)}</span>
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <h3 className="font-medium text-text-primary">{entry.food}</h3>
                              <span className={`px-2 py-1 rounded-lg text-xs font-medium ${getMealColor(entry.meal)}`}>
                                {entry.meal}
                              </span>
                            </div>
                            
                            <div className="text-sm text-text-secondary mb-2">
                              <span className="font-medium">{entry.patientName}</span> • 
                              <span className="ml-1">{entry.quantity}</span> • 
                              <span className="ml-1">{entry.calories} calories</span>
                            </div>
                            
                            {entry.notes && (
                              <p className="text-sm text-text-tertiary italic">
                                "{entry.notes}"
                              </p>
                            )}
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                            Edit
                          </button>
                          <button className="text-error hover:text-red-700 text-sm font-medium">
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">📝</div>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">
                    No entries found
                  </h3>
                  <p className="text-text-secondary">
                    No food entries for the selected date and patient
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Daily Summary */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-soft p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4">
                Daily Summary
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary">Total Calories</span>
                  <span className="font-semibold text-text-primary">{totalCalories}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary">Meals Logged</span>
                  <span className="font-semibold text-text-primary">{filteredEntries.length}</span>
                </div>
                
                <div className="pt-4 border-t border-border-light">
                  <h4 className="font-medium text-text-primary mb-3">Meal Breakdown</h4>
                  
                  {['breakfast', 'lunch', 'dinner', 'snack'].map((meal) => {
                    const mealEntries = filteredEntries.filter(entry => entry.meal === meal);
                    const mealCalories = mealEntries.reduce((sum, entry) => sum + entry.calories, 0);
                    
                    return (
                      <div key={meal} className="flex items-center justify-between py-2">
                        <div className="flex items-center space-x-2">
                          <span>{getMealIcon(meal as FoodEntry['meal'])}</span>
                          <span className="text-sm text-text-secondary capitalize">{meal}</span>
                        </div>
                        <span className="text-sm font-medium text-text-primary">
                          {mealCalories} cal
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-soft p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4">
                Quick Actions
              </h3>
              
              <div className="space-y-3">
                <button className="w-full bg-primary-500 text-white py-3 rounded-xl font-medium hover:bg-primary-600 transition-colors">
                  Add Food Entry
                </button>
                <button className="w-full bg-secondary-100 text-secondary-700 py-3 rounded-xl font-medium hover:bg-secondary-200 transition-colors">
                  Export Report
                </button>
                <button className="w-full bg-neutral-100 text-text-secondary py-3 rounded-xl font-medium hover:bg-neutral-200 transition-colors">
                  View Analytics
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
