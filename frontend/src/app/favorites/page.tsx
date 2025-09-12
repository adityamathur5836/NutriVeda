'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';

interface FavoriteItem {
  id: string;
  type: 'recipe' | 'meal-plan' | 'food' | 'exercise';
  name: string;
  description: string;
  image?: string;
  tags: string[];
  addedDate: string;
  usageCount: number;
}

const mockFavorites: FavoriteItem[] = [
  {
    id: '1',
    type: 'recipe',
    name: 'Quinoa Buddha Bowl',
    description: 'A nourishing bowl with quinoa, roasted vegetables, and tahini dressing',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&h=200&fit=crop',
    tags: ['Vegetarian', 'High-Protein', 'Vata-Pitta'],
    addedDate: '2024-01-10',
    usageCount: 15,
  },
  {
    id: '2',
    type: 'meal-plan',
    name: 'Weight Loss Plan Template',
    description: '4-week structured meal plan for healthy weight management',
    tags: ['Weight Loss', 'Balanced', 'All Doshas'],
    addedDate: '2024-01-08',
    usageCount: 8,
  },
  {
    id: '3',
    type: 'food',
    name: 'Organic Turmeric',
    description: 'High-quality turmeric powder for anti-inflammatory benefits',
    tags: ['Spice', 'Anti-inflammatory', 'Kapha-Pitta'],
    addedDate: '2024-01-05',
    usageCount: 22,
  },
  {
    id: '4',
    type: 'recipe',
    name: 'Golden Milk Latte',
    description: 'Warming turmeric latte with healing spices',
    image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=300&h=200&fit=crop',
    tags: ['Beverage', 'Warming', 'Vata-Kapha'],
    addedDate: '2024-01-03',
    usageCount: 12,
  },
];

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<FavoriteItem[]>(mockFavorites);
  const [filterType, setFilterType] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<string>('recent');

  const filteredFavorites = favorites.filter(item => {
    const matchesType = filterType === 'all' || item.type === filterType;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesType && matchesSearch;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'recent':
        return new Date(b.addedDate).getTime() - new Date(a.addedDate).getTime();
      case 'usage':
        return b.usageCount - a.usageCount;
      case 'name':
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  const getTypeIcon = (type: FavoriteItem['type']) => {
    switch (type) {
      case 'recipe':
        return '🍽️';
      case 'meal-plan':
        return '📋';
      case 'food':
        return '🥬';
      case 'exercise':
        return '🏃';
      default:
        return '⭐';
    }
  };

  const getTypeColor = (type: FavoriteItem['type']) => {
    switch (type) {
      case 'recipe':
        return 'bg-primary-100 text-primary-700';
      case 'meal-plan':
        return 'bg-secondary-100 text-secondary-700';
      case 'food':
        return 'bg-success-100 text-success-700';
      case 'exercise':
        return 'bg-accent-100 text-accent-700';
      default:
        return 'bg-neutral-100 text-neutral-700';
    }
  };

  const removeFavorite = (id: string) => {
    setFavorites(favorites.filter(item => item.id !== id));
  };

  return (
    <DashboardLayout>
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold text-text-primary mb-2">
            Favorites
          </h1>
          <p className="text-text-secondary">
            Your saved recipes, meal plans, and frequently used items
          </p>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-2xl shadow-soft p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-tertiary">
                🔍
              </span>
              <input
                type="text"
                placeholder="Search favorites..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-border-light rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-200"
              />
            </div>

            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-4 py-3 border border-border-light rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-200"
            >
              <option value="all">All Types</option>
              <option value="recipe">Recipes</option>
              <option value="meal-plan">Meal Plans</option>
              <option value="food">Foods</option>
              <option value="exercise">Exercises</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 border border-border-light rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-200"
            >
              <option value="recent">Recently Added</option>
              <option value="usage">Most Used</option>
              <option value="name">Name (A-Z)</option>
            </select>

            <button className="bg-secondary-100 text-secondary-700 px-4 py-3 rounded-xl font-medium hover:bg-secondary-200 transition-colors">
              Export List
            </button>
          </div>
        </div>

        {/* Favorites Grid */}
        {filteredFavorites.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFavorites.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl shadow-soft overflow-hidden hover:shadow-lg transition-shadow"
              >
                {item.image ? (
                  <div className="aspect-video bg-background-tertiary">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="aspect-video bg-background-tertiary flex items-center justify-center">
                    <span className="text-6xl">{getTypeIcon(item.type)}</span>
                  </div>
                )}
                
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getTypeColor(item.type)}`}>
                        {item.type.replace('-', ' ')}
                      </span>
                      <span className="text-xs text-text-tertiary">
                        Used {item.usageCount} times
                      </span>
                    </div>
                    <button
                      onClick={() => removeFavorite(item.id)}
                      className="text-text-tertiary hover:text-error transition-colors"
                    >
                      ❤️
                    </button>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-text-primary mb-2">
                    {item.name}
                  </h3>
                  
                  <p className="text-text-secondary text-sm mb-4 line-clamp-2">
                    {item.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-1 mb-4">
                    {item.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-background-tertiary text-text-tertiary rounded text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                    {item.tags.length > 3 && (
                      <span className="px-2 py-1 bg-background-tertiary text-text-tertiary rounded text-xs">
                        +{item.tags.length - 3}
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-tertiary">
                      Added {new Date(item.addedDate).toLocaleDateString()}
                    </span>
                    <div className="flex items-center space-x-2">
                      <button className="text-primary-600 hover:text-primary-700 font-medium">
                        Use
                      </button>
                      <button className="text-secondary-600 hover:text-secondary-700 font-medium">
                        Share
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">⭐</div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">
              No favorites found
            </h3>
            <p className="text-text-secondary mb-6">
              {searchQuery || filterType !== 'all'
                ? 'Try adjusting your search or filters'
                : 'Start adding items to your favorites to see them here'
              }
            </p>
            {!searchQuery && filterType === 'all' && (
              <div className="space-y-3">
                <button className="bg-primary-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-primary-600 transition-colors">
                  Browse Recipes
                </button>
                <button className="bg-secondary-100 text-secondary-700 px-6 py-3 rounded-xl font-medium hover:bg-secondary-200 transition-colors">
                  Explore Meal Plans
                </button>
              </div>
            )}
          </div>
        )}

        {/* Quick Stats */}
        {filteredFavorites.length > 0 && (
          <div className="mt-8 bg-white rounded-2xl shadow-soft p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">
              Favorites Summary
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['recipe', 'meal-plan', 'food', 'exercise'].map((type) => {
                const count = favorites.filter(item => item.type === type).length;
                return (
                  <div key={type} className="text-center">
                    <div className="text-2xl mb-1">{getTypeIcon(type as FavoriteItem['type'])}</div>
                    <div className="text-2xl font-bold text-text-primary">{count}</div>
                    <div className="text-sm text-text-secondary capitalize">
                      {type.replace('-', ' ')}s
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
