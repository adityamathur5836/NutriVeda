'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { formatDate, getDoshaColor } from '@/lib/utils';
import { useToast } from '@/components/ui/Toast';
import NewPatientModal from '@/components/modals/NewPatientModal';
import {
  PlusIcon,
  EditIcon,
  ClipboardIcon,
  UsersIcon,
  HeartIcon,
  CalendarIcon,
  SearchIcon
} from '@/components/ui/Icons';

interface Patient {
  id: string;
  name: string;
  email: string;
  phone: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  dosha: string;
  weight: number;
  height: number;
  lastVisit: string;
  status: 'active' | 'inactive' | 'pending';
  avatar?: string;
}

const mockPatients: Patient[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    phone: '+1 (555) 123-4567',
    age: 32,
    gender: 'female',
    dosha: 'Vata-Pitta',
    weight: 65,
    height: 165,
    lastVisit: '2024-01-15T10:30:00Z',
    status: 'active',
  },
  {
    id: '2',
    name: 'Michael Chen',
    email: 'michael.chen@email.com',
    phone: '+1 (555) 234-5678',
    age: 28,
    gender: 'male',
    dosha: 'Kapha',
    weight: 78,
    height: 175,
    lastVisit: '2024-01-12T14:15:00Z',
    status: 'active',
  },
  {
    id: '3',
    name: 'Emily Davis',
    email: 'emily.davis@email.com',
    phone: '+1 (555) 345-6789',
    age: 45,
    gender: 'female',
    dosha: 'Pitta',
    weight: 58,
    height: 160,
    lastVisit: '2024-01-10T09:00:00Z',
    status: 'pending',
  },
  {
    id: '4',
    name: 'David Wilson',
    email: 'david.wilson@email.com',
    phone: '+1 (555) 456-7890',
    age: 38,
    gender: 'male',
    dosha: 'Vata',
    weight: 72,
    height: 180,
    lastVisit: '2024-01-08T16:30:00Z',
    status: 'active',
  },
];

export default function PatientsPage() {
  const router = useRouter();
  const { addToast } = useToast();
  const [patients, setPatients] = useState<Patient[]>(mockPatients);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDosha, setFilterDosha] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('authToken');
      const response = await fetch('http://localhost:5001/api/patients', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        setPatients(data.data || mockPatients);
      }
    } catch (error) {
      console.error('Error fetching patients:', error);
      // Use mock data as fallback
      setPatients(mockPatients);
    } finally {
      setLoading(false);
    }
  };

  const handleViewPatient = (patientId: string) => {
    router.push(`/patients/${patientId}`);
  };

  const handleEditPatient = (patientId: string) => {
    addToast({
      type: 'info',
      title: 'Edit Patient',
      message: 'Edit functionality will be implemented soon.'
    });
  };

  const handleCreateDietPlan = (patientId: string) => {
    router.push(`/diet-charts/new?patient=${patientId}`);
  };

  const handleAddNewPatient = () => {
    setShowAddModal(true);
  };

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         patient.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDosha = filterDosha === 'all' || patient.dosha.toLowerCase().includes(filterDosha.toLowerCase());
    const matchesStatus = filterStatus === 'all' || patient.status === filterStatus;
    
    return matchesSearch && matchesDosha && matchesStatus;
  });

  const getStatusColor = (status: Patient['status']) => {
    switch (status) {
      case 'active':
        return 'bg-success text-white';
      case 'pending':
        return 'bg-warning text-white';
      case 'inactive':
        return 'bg-neutral-400 text-white';
      default:
        return 'bg-neutral-400 text-white';
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
            <div>
              <h1 className="text-2xl sm:text-3xl font-display font-bold text-text-primary mb-2">
                Patients
              </h1>
              <p className="text-text-secondary">
                Manage patient profiles and medical records
              </p>
            </div>
            <button
              onClick={handleAddNewPatient}
              className="bg-green-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-medium hover:bg-green-700 transition-colors duration-200 flex items-center justify-center space-x-2 shadow-sm w-full sm:w-auto"
            >
              <PlusIcon size={20} />
              <span>Add New Patient</span>
            </button>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-2xl shadow-soft p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-tertiary">
                🔍
              </span>
              <input
                type="text"
                placeholder="Search patients..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-border-light rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-200 focus:border-primary-300"
              />
            </div>

            {/* Dosha Filter */}
            <select
              value={filterDosha}
              onChange={(e) => setFilterDosha(e.target.value)}
              className="px-4 py-3 border border-border-light rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-200 focus:border-primary-300"
            >
              <option value="all">All Doshas</option>
              <option value="vata">Vata</option>
              <option value="pitta">Pitta</option>
              <option value="kapha">Kapha</option>
              <option value="vata-pitta">Vata-Pitta</option>
              <option value="pitta-kapha">Pitta-Kapha</option>
              <option value="vata-kapha">Vata-Kapha</option>
            </select>

            {/* Status Filter */}
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-3 border border-border-light rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-200 focus:border-primary-300"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="pending">Pending</option>
              <option value="inactive">Inactive</option>
            </select>

            {/* Export Button */}
            <button className="bg-secondary-100 text-secondary-700 px-4 py-3 rounded-xl font-medium hover:bg-secondary-200 transition-colors">
              Export List
            </button>
          </div>
        </div>

        {/* Patients List - Responsive */}
        <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
          {/* Desktop Table View */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full">
              <thead className="bg-background-tertiary">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-text-primary">
                    Patient
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-text-primary">
                    Contact
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-text-primary">
                    Demographics
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-text-primary">
                    Dosha
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-text-primary">
                    Last Visit
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-text-primary">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-text-primary">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-light">
                {filteredPatients.map((patient) => (
                  <tr key={patient.id} className="hover:bg-background-secondary transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary-200 rounded-full flex items-center justify-center">
                          <span className="text-primary-700 font-semibold text-sm">
                            {patient.name.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <div className="font-medium text-text-primary">{patient.name}</div>
                          <div className="text-sm text-text-tertiary">ID: {patient.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm">
                        <div className="text-text-primary">{patient.email}</div>
                        <div className="text-text-tertiary">{patient.phone}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm">
                        <div className="text-text-primary">{patient.age} years, {patient.gender}</div>
                        <div className="text-text-tertiary">{patient.weight}kg, {patient.height}cm</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${getDoshaColor(patient.dosha)}`}>
                        {patient.dosha}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-text-secondary">
                      {formatDate(patient.lastVisit)}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(patient.status)}`}>
                        {patient.status.charAt(0).toUpperCase() + patient.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleViewPatient(patient.id)}
                          className="p-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors duration-200 flex items-center space-x-1"
                          title="View Patient Details"
                        >
                          <UsersIcon size={16} />
                          <span className="text-sm font-medium">View</span>
                        </button>
                        <button
                          onClick={() => handleEditPatient(patient.id)}
                          className="p-2 text-slate-600 hover:text-slate-700 hover:bg-slate-50 rounded-lg transition-colors duration-200 flex items-center space-x-1"
                          title="Edit Patient"
                        >
                          <EditIcon size={16} />
                          <span className="text-sm font-medium">Edit</span>
                        </button>
                        <button
                          onClick={() => handleCreateDietPlan(patient.id)}
                          className="p-2 text-green-600 hover:text-green-700 hover:bg-green-50 rounded-lg transition-colors duration-200 flex items-center space-x-1"
                          title="Create Diet Plan"
                        >
                          <ClipboardIcon size={16} />
                          <span className="text-sm font-medium">Diet Plan</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card View */}
          <div className="lg:hidden divide-y divide-border-light">
            {filteredPatients.map((patient) => (
              <div key={patient.id} className="p-4 hover:bg-background-secondary transition-colors">
                <div className="flex items-start space-x-3">
                  <div className="w-12 h-12 bg-primary-200 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-primary-700 font-semibold">
                      {patient.name.charAt(0)}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-text-primary truncate">
                          {patient.name}
                        </h3>
                        <p className="text-sm text-text-secondary">
                          {patient.email}
                        </p>
                        <p className="text-sm text-text-tertiary">
                          {patient.age} years, {patient.gender} • {patient.weight}kg
                        </p>
                      </div>

                      <div className="flex flex-col items-end space-y-1">
                        <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${getDoshaColor(patient.dosha)}`}>
                          {patient.dosha}
                        </span>
                        <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(patient.status)}`}>
                          {patient.status.charAt(0).toUpperCase() + patient.status.slice(1)}
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-xs text-text-tertiary">
                        Last visit: {formatDate(patient.lastVisit)}
                      </span>

                      <div className="flex items-center space-x-1">
                        <button
                          onClick={() => handleViewPatient(patient.id)}
                          className="p-1.5 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors duration-200"
                          title="View Patient Details"
                        >
                          <UsersIcon size={14} />
                        </button>
                        <button
                          onClick={() => handleEditPatient(patient.id)}
                          className="p-1.5 text-slate-600 hover:text-slate-700 hover:bg-slate-50 rounded-lg transition-colors duration-200"
                          title="Edit Patient"
                        >
                          <EditIcon size={14} />
                        </button>
                        <button
                          onClick={() => handleCreateDietPlan(patient.id)}
                          className="p-1.5 text-green-600 hover:text-green-700 hover:bg-green-50 rounded-lg transition-colors duration-200"
                          title="Create Diet Plan"
                        >
                          <ClipboardIcon size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredPatients.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">👥</div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">
                No patients found
              </h3>
              <p className="text-text-secondary">
                {searchQuery || filterDosha !== 'all' || filterStatus !== 'all'
                  ? 'Try adjusting your search or filters'
                  : 'Add your first patient to get started'
                }
              </p>
            </div>
          )}
        </div>

        {/* Pagination */}
        {filteredPatients.length > 0 && (
          <div className="mt-6 flex items-center justify-between">
            <div className="text-sm text-text-secondary">
              Showing {filteredPatients.length} of {patients.length} patients
            </div>
            <div className="flex items-center space-x-2">
              <button className="px-4 py-2 border border-border-light rounded-lg text-sm font-medium text-text-secondary hover:bg-background-secondary transition-colors">
                Previous
              </button>
              <button className="px-4 py-2 bg-primary-500 text-white rounded-lg text-sm font-medium">
                1
              </button>
              <button className="px-4 py-2 border border-border-light rounded-lg text-sm font-medium text-text-secondary hover:bg-background-secondary transition-colors">
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* New Patient Modal */}
      <NewPatientModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSuccess={(newPatient) => {
          setPatients(prev => [newPatient, ...prev]);
          setShowAddModal(false);
          addToast({
            type: 'success',
            title: 'Patient Added',
            message: `${newPatient.name} has been added successfully.`
          });
        }}
      />
    </DashboardLayout>
  );
}
