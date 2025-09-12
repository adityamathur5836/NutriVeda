'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';

interface Recipe {
  id: string;
  name: string;
  description: string;
  image: string;
  prepTime: number;
  cookTime: number;
  servings: number;
  difficulty: 'easy' | 'medium' | 'hard';
  dosha: string[];
  calories: number;
  tags: string[];
  ingredients: string[];
}

const mockRecipes: Recipe[] = [
  {
    id: '1',
    name: 'Quinoa Buddha Bowl',
    description: 'A nourishing bowl with quinoa, roasted vegetables, and tahini dressing',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&h=200&fit=crop',
    prepTime: 15,
    cookTime: 25,
    servings: 2,
    difficulty: 'easy',
    dosha: ['Vata', 'Pitta'],
    calories: 420,
    tags: ['Vegetarian', 'Gluten-Free', 'High-Protein'],
    ingredients: ['Quinoa', 'Sweet potato', 'Broccoli', 'Chickpeas', 'Tahini'],
  },
  {
    id: '2',
    name: 'Ayurvedic Golden Milk',
    description: 'Warming turmeric latte with healing spices',
    image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=300&h=200&fit=crop',
    prepTime: 5,
    cookTime: 10,
    servings: 1,
    difficulty: 'easy',
    dosha: ['Vata', 'Kapha'],
    calories: 150,
    tags: ['Vegan', 'Anti-inflammatory', 'Warming'],
    ingredients: ['Turmeric', 'Ginger', 'Cinnamon', 'Coconut milk', 'Honey'],
  },
  {
    id: '3',
    name: 'Kitchari',
    description: 'Traditional Ayurvedic cleansing meal with rice and lentils',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=300&h=200&fit=crop',
    prepTime: 10,
    cookTime: 30,
    servings: 4,
    difficulty: 'medium',
    dosha: ['Vata', 'Pitta', 'Kapha'],
    calories: 280,
    tags: ['Vegetarian', 'Detox', 'Easy-to-digest'],
    ingredients: ['Basmati rice', 'Mung dal', 'Turmeric', 'Cumin', 'Ghee'],
  },
];

export default function HealthyMenuPage() {
  const [recipes, setRecipes] = useState<Recipe[]>(mockRecipes);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDosha, setFilterDosha] = useState<string>('all');
  const [filterDifficulty, setFilterDifficulty] = useState<string>('all');
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  const filteredRecipes = recipes.filter(recipe => {
    const matchesSearch = recipe.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         recipe.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         recipe.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesDosha = filterDosha === 'all' || recipe.dosha.includes(filterDosha);
    const matchesDifficulty = filterDifficulty === 'all' || recipe.difficulty === filterDifficulty;
    
    return matchesSearch && matchesDosha && matchesDifficulty;
  });

  const getDifficultyColor = (difficulty: Recipe['difficulty']) => {
    switch (difficulty) {
      case 'easy':
        return 'bg-success text-white';
      case 'medium':
        return 'bg-warning text-white';
      case 'hard':
        return 'bg-error text-white';
      default:
        return 'bg-neutral-400 text-white';
    }
  };

  return (
    <DashboardLayout>
      <div className="p-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-display font-bold text-text-primary mb-2">
                Healthy Menu
              </h1>
              <p className="text-text-secondary">
                Discover Ayurvedic recipes and meal recommendations
              </p>
            </div>
            <button className="bg-primary-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-primary-600 transition-colors">
              Add Recipe
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-soft p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-tertiary">
                🔍
              </span>
              <input
                type="text"
                placeholder="Search recipes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-border-light rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-200"
              />
            </div>

            <select
              value={filterDosha}
              onChange={(e) => setFilterDosha(e.target.value)}
              className="px-4 py-3 border border-border-light rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-200"
            >
              <option value="all">All Doshas</option>
              <option value="Vata">Vata</option>
              <option value="Pitta">Pitta</option>
              <option value="Kapha">Kapha</option>
            </select>

            <select
              value={filterDifficulty}
              onChange={(e) => setFilterDifficulty(e.target.value)}
              className="px-4 py-3 border border-border-light rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-200"
            >
              <option value="all">All Difficulties</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>

            <button className="bg-secondary-100 text-secondary-700 px-4 py-3 rounded-xl font-medium hover:bg-secondary-200 transition-colors">
              Export Menu
            </button>
          </div>
        </div>

        {/* Recipe Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRecipes.map((recipe) => (
            <div
              key={recipe.id}
              className="bg-white rounded-2xl shadow-soft overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => setSelectedRecipe(recipe)}
            >
              <div className="aspect-video bg-background-tertiary relative">
                <img
                  src={recipe.image}
                  alt={recipe.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(recipe.difficulty)}`}>
                    {recipe.difficulty}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-lg font-semibold text-text-primary mb-2">
                  {recipe.name}
                </h3>
                <p className="text-text-secondary text-sm mb-4 line-clamp-2">
                  {recipe.description}
                </p>
                
                <div className="flex items-center justify-between text-sm text-text-tertiary mb-4">
                  <span>⏱️ {recipe.prepTime + recipe.cookTime} min</span>
                  <span>👥 {recipe.servings} servings</span>
                  <span>🔥 {recipe.calories} cal</span>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {recipe.dosha.map((dosha) => (
                    <span
                      key={dosha}
                      className="px-2 py-1 bg-primary-100 text-primary-700 rounded-lg text-xs font-medium"
                    >
                      {dosha}
                    </span>
                  ))}
                </div>
                
                <div className="flex flex-wrap gap-1">
                  {recipe.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-background-tertiary text-text-tertiary rounded text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                  {recipe.tags.length > 3 && (
                    <span className="px-2 py-1 bg-background-tertiary text-text-tertiary rounded text-xs">
                      +{recipe.tags.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredRecipes.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🥗</div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">
              No recipes found
            </h3>
            <p className="text-text-secondary">
              Try adjusting your search or filters
            </p>
          </div>
        )}
      </div>

      {/* Recipe Detail Modal */}
      {selectedRecipe && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-modal">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              <img
                src={selectedRecipe.image}
                alt={selectedRecipe.name}
                className="w-full h-64 object-cover"
              />
              <button
                onClick={() => setSelectedRecipe(null)}
                className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg hover:bg-neutral-100 transition-colors"
              >
                ❌
              </button>
            </div>
            
            <div className="p-6">
              <h2 className="text-2xl font-bold text-text-primary mb-4">
                {selectedRecipe.name}
              </h2>
              
              <p className="text-text-secondary mb-6">
                {selectedRecipe.description}
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-2xl mb-1">⏱️</div>
                  <div className="text-sm text-text-tertiary">Prep Time</div>
                  <div className="font-semibold">{selectedRecipe.prepTime} min</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl mb-1">🍳</div>
                  <div className="text-sm text-text-tertiary">Cook Time</div>
                  <div className="font-semibold">{selectedRecipe.cookTime} min</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl mb-1">👥</div>
                  <div className="text-sm text-text-tertiary">Servings</div>
                  <div className="font-semibold">{selectedRecipe.servings}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl mb-1">🔥</div>
                  <div className="text-sm text-text-tertiary">Calories</div>
                  <div className="font-semibold">{selectedRecipe.calories}</div>
                </div>
              </div>
              
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-text-primary mb-3">Ingredients</h3>
                <ul className="space-y-2">
                  {selectedRecipe.ingredients.map((ingredient, index) => (
                    <li key={index} className="flex items-center space-x-2">
                      <span className="w-2 h-2 bg-primary-500 rounded-full"></span>
                      <span className="text-text-secondary">{ingredient}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-2">
                  {selectedRecipe.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-background-tertiary text-text-tertiary rounded-lg text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <button className="bg-primary-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-primary-600 transition-colors">
                  Add to Meal Plan
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
