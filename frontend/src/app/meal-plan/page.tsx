'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';

interface MealPlan {
  id: string;
  name: string;
  patient: string;
  duration: string;
  status: 'active' | 'draft' | 'completed';
  createdAt: string;
  meals: {
    breakfast: string;
    lunch: string;
    dinner: string;
    snacks: string[];
  };
}

const mockMealPlans: MealPlan[] = [
  {
    id: '1',
    name: 'Weight Loss Plan - Sarah',
    patient: 'Sarah Johnson',
    duration: '4 weeks',
    status: 'active',
    createdAt: '2024-01-15T10:30:00Z',
    meals: {
      breakfast: 'Quinoa porridge with berries',
      lunch: 'Grilled chicken salad',
      dinner: 'Steamed vegetables with brown rice',
      snacks: ['Green tea', 'Almonds'],
    },
  },
  {
    id: '2',
    name: 'Digestive Health - Michael',
    patient: 'Michael Chen',
    duration: '6 weeks',
    status: 'draft',
    createdAt: '2024-01-12T14:15:00Z',
    meals: {
      breakfast: 'Kitchari with ghee',
      lunch: 'Mung dal soup',
      dinner: 'Steamed vegetables',
      snacks: ['Ginger tea', 'Dates'],
    },
  },
];

export default function MealPlanPage() {
  const [mealPlans, setMealPlans] = useState<MealPlan[]>(mockMealPlans);
  const [selectedPlan, setSelectedPlan] = useState<MealPlan | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const getStatusColor = (status: MealPlan['status']) => {
    switch (status) {
      case 'active':
        return 'bg-success text-white';
      case 'draft':
        return 'bg-warning text-white';
      case 'completed':
        return 'bg-neutral-400 text-white';
      default:
        return 'bg-neutral-400 text-white';
    }
  };

  return (
    <DashboardLayout>
      <div className="p-8">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-display font-bold text-text-primary mb-2">
                Meal Plans
              </h1>
              <p className="text-text-secondary">
                Create and manage personalized meal plans for patients
              </p>
            </div>
            <button
              onClick={() => setShowCreateModal(true)}
              className="bg-primary-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-primary-600 transition-colors"
            >
              Create Meal Plan
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Meal Plans List */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {mealPlans.map((plan) => (
                <div
                  key={plan.id}
                  className="bg-white rounded-2xl shadow-soft p-6 hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => setSelectedPlan(plan)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-text-primary mb-1">
                        {plan.name}
                      </h3>
                      <p className="text-text-secondary text-sm">
                        Patient: {plan.patient}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(plan.status)}`}>
                      {plan.status}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <span className="text-sm text-text-tertiary">Duration</span>
                      <p className="font-medium text-text-primary">{plan.duration}</p>
                    </div>
                    <div>
                      <span className="text-sm text-text-tertiary">Created</span>
                      <p className="font-medium text-text-primary">
                        {new Date(plan.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  
                  <div className="border-t border-border-light pt-4">
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-text-tertiary">Breakfast</span>
                        <p className="text-text-primary truncate">{plan.meals.breakfast}</p>
                      </div>
                      <div>
                        <span className="text-text-tertiary">Lunch</span>
                        <p className="text-text-primary truncate">{plan.meals.lunch}</p>
                      </div>
                      <div>
                        <span className="text-text-tertiary">Dinner</span>
                        <p className="text-text-primary truncate">{plan.meals.dinner}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Meal Plan Details */}
          <div>
            {selectedPlan ? (
              <div className="bg-white rounded-2xl shadow-soft p-6">
                <h3 className="text-lg font-semibold text-text-primary mb-4">
                  Plan Details
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-text-tertiary">Plan Name</label>
                    <p className="font-medium text-text-primary">{selectedPlan.name}</p>
                  </div>
                  
                  <div>
                    <label className="text-sm text-text-tertiary">Patient</label>
                    <p className="font-medium text-text-primary">{selectedPlan.patient}</p>
                  </div>
                  
                  <div>
                    <label className="text-sm text-text-tertiary">Duration</label>
                    <p className="font-medium text-text-primary">{selectedPlan.duration}</p>
                  </div>
                  
                  <div>
                    <label className="text-sm text-text-tertiary">Status</label>
                    <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedPlan.status)}`}>
                      {selectedPlan.status}
                    </span>
                  </div>
                </div>
                
                <div className="mt-6 pt-6 border-t border-border-light">
                  <h4 className="font-semibold text-text-primary mb-4">Daily Meals</h4>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-text-secondary">Breakfast</label>
                      <p className="text-text-primary">{selectedPlan.meals.breakfast}</p>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium text-text-secondary">Lunch</label>
                      <p className="text-text-primary">{selectedPlan.meals.lunch}</p>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium text-text-secondary">Dinner</label>
                      <p className="text-text-primary">{selectedPlan.meals.dinner}</p>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium text-text-secondary">Snacks</label>
                      <ul className="list-disc list-inside text-text-primary">
                        {selectedPlan.meals.snacks.map((snack, index) => (
                          <li key={index}>{snack}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 space-y-3">
                  <button className="w-full bg-primary-500 text-white py-3 rounded-xl font-medium hover:bg-primary-600 transition-colors">
                    Edit Plan
                  </button>
                  <button className="w-full bg-secondary-100 text-secondary-700 py-3 rounded-xl font-medium hover:bg-secondary-200 transition-colors">
                    Export PDF
                  </button>
                  <button className="w-full bg-neutral-100 text-text-secondary py-3 rounded-xl font-medium hover:bg-neutral-200 transition-colors">
                    Duplicate Plan
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-soft p-6 text-center">
                <div className="text-6xl mb-4">🍽️</div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">
                  Select a Meal Plan
                </h3>
                <p className="text-text-secondary">
                  Choose a meal plan from the list to view details
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
