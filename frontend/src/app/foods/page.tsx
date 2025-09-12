'use client';

import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';

interface Food {
  id: string;
  name: string;
  category: string;
  calories_per_100g: string;
  protein_per_100g: string;
  carbs_per_100g: string;
  fat_per_100g: string;
  fiber_per_100g: string;
  vitamins: Record<string, number>;
  minerals: Record<string, number>;
  rasa: string[];
  virya: string;
  vipaka: string;
  dosha_effects: {
    vata: string;
    pitta: string;
    kapha: string;
  };
  seasonal_suitability: string[];
  preparation_methods: string[];
}

interface FoodsResponse {
  success: boolean;
  data: Food[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export default function FoodsPage() {
  const [foods, setFoods] = useState<Food[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [categories, setCategories] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalFoods, setTotalFoods] = useState(0);
  const [selectedFood, setSelectedFood] = useState<Food | null>(null);

  const fetchFoods = async (page = 1, search = '', category = '') => {
    try {
      setLoading(true);
      const token = localStorage.getItem('authToken');

      const params = new URLSearchParams({
        page: page.toString(),
        limit: '12'
      });

      if (search) params.append('search', search);
      if (category) params.append('category', category);

      const response = await fetch(`http://localhost:5001/api/foods?${params}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error('Failed to fetch foods');
      }

      const data: FoodsResponse = await response.json();
      setFoods(data.data);
      setCurrentPage(data.pagination.page);
      setTotalPages(data.pagination.totalPages);
      setTotalFoods(data.pagination.total);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch foods');
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch('http://localhost:5001/api/foods/categories', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        setCategories(data.data);
      }
    } catch (err) {
      console.error('Failed to fetch categories:', err);
    }
  };

  useEffect(() => {
    fetchFoods();
    fetchCategories();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchFoods(1, searchTerm, selectedCategory);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    fetchFoods(page, searchTerm, selectedCategory);
  };

  const getDoshaColor = (effect: string) => {
    switch (effect) {
      case 'increase': return 'text-red-600 bg-red-50';
      case 'decrease': return 'text-green-600 bg-green-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  if (loading && foods.length === 0) {
    return (
      <DashboardLayout>
        <div className="p-8">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Foods Database
          </h1>
          <p className="text-gray-600 mb-6">
            Comprehensive database with {totalFoods} foods including nutritional and Ayurvedic information
          </p>

          {/* Search and Filter */}
          <form onSubmit={handleSearch} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Search Foods
                </label>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by name..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option value="">All Categories</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
                >
                  Search
                </button>
              </div>
            </div>
          </form>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* Foods Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {foods.map((food) => (
            <div key={food.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
                 onClick={() => setSelectedFood(food)}>
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-semibold text-gray-900">{food.name}</h3>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                  {food.category}
                </span>
              </div>

              {/* Nutritional Info */}
              <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                <div className="bg-gray-50 p-2 rounded">
                  <span className="text-gray-600">Calories:</span>
                  <span className="font-medium ml-1">{food.calories_per_100g}/100g</span>
                </div>
                <div className="bg-gray-50 p-2 rounded">
                  <span className="text-gray-600">Protein:</span>
                  <span className="font-medium ml-1">{food.protein_per_100g}g</span>
                </div>
                <div className="bg-gray-50 p-2 rounded">
                  <span className="text-gray-600">Carbs:</span>
                  <span className="font-medium ml-1">{food.carbs_per_100g}g</span>
                </div>
                <div className="bg-gray-50 p-2 rounded">
                  <span className="text-gray-600">Fat:</span>
                  <span className="font-medium ml-1">{food.fat_per_100g}g</span>
                </div>
              </div>

              {/* Ayurvedic Properties */}
              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Ayurvedic Properties</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Rasa:</span>
                    <span className="font-medium">{food.rasa.join(', ')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Virya:</span>
                    <span className="font-medium capitalize">{food.virya}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Vipaka:</span>
                    <span className="font-medium capitalize">{food.vipaka}</span>
                  </div>
                </div>
              </div>

              {/* Dosha Effects */}
              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Dosha Effects</h4>
                <div className="flex gap-2">
                  <span className={`px-2 py-1 text-xs rounded-full ${getDoshaColor(food.dosha_effects.vata)}`}>
                    V: {food.dosha_effects.vata}
                  </span>
                  <span className={`px-2 py-1 text-xs rounded-full ${getDoshaColor(food.dosha_effects.pitta)}`}>
                    P: {food.dosha_effects.pitta}
                  </span>
                  <span className={`px-2 py-1 text-xs rounded-full ${getDoshaColor(food.dosha_effects.kapha)}`}>
                    K: {food.dosha_effects.kapha}
                  </span>
                </div>
              </div>

              {/* Preparation Methods */}
              <div className="text-xs text-gray-500">
                <span className="font-medium">Preparation:</span> {food.preparation_methods.join(', ')}
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center space-x-2">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              Previous
            </button>

            <span className="px-4 py-2 text-sm text-gray-600">
              Page {currentPage} of {totalPages}
            </span>

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              Next
            </button>
          </div>
        )}

        {/* Food Details Modal */}
        {selectedFood && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-2xl font-bold text-gray-900">{selectedFood.name}</h2>
                  <button
                    onClick={() => setSelectedFood(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Nutritional Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Nutritional Information (per 100g)</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Calories:</span>
                        <span className="font-medium">{selectedFood.calories_per_100g}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Protein:</span>
                        <span className="font-medium">{selectedFood.protein_per_100g}g</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Carbohydrates:</span>
                        <span className="font-medium">{selectedFood.carbs_per_100g}g</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Fat:</span>
                        <span className="font-medium">{selectedFood.fat_per_100g}g</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Fiber:</span>
                        <span className="font-medium">{selectedFood.fiber_per_100g}g</span>
                      </div>
                    </div>

                    {/* Vitamins & Minerals */}
                    <div className="mt-4">
                      <h4 className="font-medium text-gray-900 mb-2">Vitamins & Minerals</h4>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        {Object.entries(selectedFood.vitamins).map(([vitamin, value]) => (
                          <div key={vitamin} className="flex justify-between">
                            <span className="text-gray-600">Vitamin {vitamin}:</span>
                            <span className="font-medium">{value}mg</span>
                          </div>
                        ))}
                        {Object.entries(selectedFood.minerals).map(([mineral, value]) => (
                          <div key={mineral} className="flex justify-between">
                            <span className="text-gray-600">{mineral}:</span>
                            <span className="font-medium">{value}mg</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Ayurvedic Properties */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Ayurvedic Properties</h3>

                    <div className="space-y-4">
                      <div>
                        <span className="text-sm font-medium text-gray-700">Rasa (Taste):</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {selectedFood.rasa.map((rasa) => (
                            <span key={rasa} className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">
                              {rasa}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="text-sm font-medium text-gray-700">Virya (Energy):</span>
                        <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs capitalize">
                          {selectedFood.virya}
                        </span>
                      </div>

                      <div>
                        <span className="text-sm font-medium text-gray-700">Vipaka (Post-digestive effect):</span>
                        <span className="ml-2 font-medium capitalize">{selectedFood.vipaka}</span>
                      </div>

                      <div>
                        <span className="text-sm font-medium text-gray-700">Dosha Effects:</span>
                        <div className="flex gap-2 mt-1">
                          <span className={`px-2 py-1 text-xs rounded-full ${getDoshaColor(selectedFood.dosha_effects.vata)}`}>
                            Vata: {selectedFood.dosha_effects.vata}
                          </span>
                          <span className={`px-2 py-1 text-xs rounded-full ${getDoshaColor(selectedFood.dosha_effects.pitta)}`}>
                            Pitta: {selectedFood.dosha_effects.pitta}
                          </span>
                          <span className={`px-2 py-1 text-xs rounded-full ${getDoshaColor(selectedFood.dosha_effects.kapha)}`}>
                            Kapha: {selectedFood.dosha_effects.kapha}
                          </span>
                        </div>
                      </div>

                      <div>
                        <span className="text-sm font-medium text-gray-700">Seasonal Suitability:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {selectedFood.seasonal_suitability.map((season) => (
                            <span key={season} className="px-2 py-1 bg-orange-100 text-orange-800 rounded text-xs">
                              {season}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="text-sm font-medium text-gray-700">Preparation Methods:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {selectedFood.preparation_methods.map((method) => (
                            <span key={method} className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-xs">
                              {method}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex gap-3">
                  <button className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">
                    Add to Diet Chart
                  </button>
                  <button className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors">
                    Add to Favorites
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
