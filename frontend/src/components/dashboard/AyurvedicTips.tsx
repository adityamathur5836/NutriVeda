'use client';

import { useState, useEffect } from 'react';

interface AyurvedicTip {
  id: string;
  title: string;
  content: string;
  category: 'seasonal' | 'dosha' | 'lifestyle' | 'nutrition' | 'practice';
  icon: string;
  source?: string;
}

export default function AyurvedicTips() {
  const [currentTip, setCurrentTip] = useState<AyurvedicTip | null>(null);
  const [tipIndex, setTipIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const tips: AyurvedicTip[] = [
    {
      id: '1',
      title: 'Winter Wellness',
      content: 'As winter approaches, recommend warm, cooked foods and warming spices like ginger, cinnamon, and cardamom to balance Vata dosha.',
      category: 'seasonal',
      icon: '❄️',
      source: 'Charaka Samhita'
    },
    {
      id: '2',
      title: 'Mindful Eating',
      content: 'Encourage patients to eat in a calm environment, chew thoroughly, and avoid distractions during meals for optimal digestion.',
      category: 'lifestyle',
      icon: '🧘‍♀️',
      source: 'Ayurvedic Principles'
    },
    {
      id: '3',
      title: 'Pitta Balance',
      content: 'For Pitta constitution, recommend cooling foods like cucumber, coconut, and sweet fruits. Avoid spicy and acidic foods.',
      category: 'dosha',
      icon: '🔥',
      source: 'Sushruta Samhita'
    },
    {
      id: '4',
      title: 'Morning Routine',
      content: 'Start the day with warm water and lemon to stimulate digestion and cleanse the system. Best practice for all doshas.',
      category: 'practice',
      icon: '🌅',
      source: 'Traditional Practice'
    },
    {
      id: '5',
      title: 'Kapha Season',
      content: 'During spring, recommend light, warm, and spicy foods to counter Kapha accumulation. Include bitter and astringent tastes.',
      category: 'seasonal',
      icon: '🌸',
      source: 'Ashtanga Hridaya'
    },
    {
      id: '6',
      title: 'Six Tastes',
      content: 'Include all six tastes (sweet, sour, salty, bitter, pungent, astringent) in daily meals for complete nutrition and satisfaction.',
      category: 'nutrition',
      icon: '👅',
      source: 'Ayurvedic Nutrition'
    }
  ];

  useEffect(() => {
    setCurrentTip(tips[0]);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      nextTip();
    }, 8000); // Change tip every 8 seconds

    return () => clearInterval(interval);
  }, [tipIndex]);

  const nextTip = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setTipIndex((prev) => (prev + 1) % tips.length);
      setCurrentTip(tips[(tipIndex + 1) % tips.length]);
      setIsAnimating(false);
    }, 300);
  };

  const previousTip = () => {
    setIsAnimating(true);
    setTimeout(() => {
      const newIndex = tipIndex === 0 ? tips.length - 1 : tipIndex - 1;
      setTipIndex(newIndex);
      setCurrentTip(tips[newIndex]);
      setIsAnimating(false);
    }, 300);
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      seasonal: 'bg-blue-100 text-blue-700',
      dosha: 'bg-purple-100 text-purple-700',
      lifestyle: 'bg-green-100 text-green-700',
      nutrition: 'bg-amber-100 text-amber-700',
      practice: 'bg-rose-100 text-rose-700'
    };
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-700';
  };

  if (!currentTip) return null;

  return (
    <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl border border-orange-200 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-slate-900">Ayurvedic Wisdom</h2>
        <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-amber-500 rounded-lg flex items-center justify-center">
          <span className="text-white text-sm">🕉️</span>
        </div>
      </div>

      <div className={`transition-all duration-300 ${isAnimating ? 'opacity-0 transform scale-95' : 'opacity-100 transform scale-100'}`}>
        <div className="text-center mb-4">
          <div className="text-4xl mb-3">{currentTip.icon}</div>
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(currentTip.category)}`}>
            {currentTip.category.charAt(0).toUpperCase() + currentTip.category.slice(1)}
          </span>
        </div>

        <div className="text-center space-y-4">
          <h3 className="text-lg font-semibold text-slate-900">
            {currentTip.title}
          </h3>
          
          <p className="text-slate-700 leading-relaxed">
            {currentTip.content}
          </p>
          
          {currentTip.source && (
            <p className="text-xs text-slate-500 italic">
              — {currentTip.source}
            </p>
          )}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between mt-6">
        <button
          onClick={previousTip}
          className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center hover:bg-slate-50 transition-colors duration-200"
        >
          <span className="text-slate-400">←</span>
        </button>

        {/* Dots Indicator */}
        <div className="flex space-x-2">
          {tips.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setIsAnimating(true);
                setTimeout(() => {
                  setTipIndex(index);
                  setCurrentTip(tips[index]);
                  setIsAnimating(false);
                }, 300);
              }}
              className={`w-2 h-2 rounded-full transition-all duration-200 ${
                index === tipIndex 
                  ? 'bg-orange-500 w-6' 
                  : 'bg-orange-200 hover:bg-orange-300'
              }`}
            />
          ))}
        </div>

        <button
          onClick={nextTip}
          className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center hover:bg-slate-50 transition-colors duration-200"
        >
          <span className="text-slate-400">→</span>
        </button>
      </div>

      {/* Daily Tip Footer */}
      <div className="mt-6 pt-4 border-t border-orange-200">
        <div className="flex items-center justify-center space-x-2">
          <span className="text-xs text-orange-700">💡</span>
          <span className="text-xs text-orange-700 font-medium">
            Daily Ayurvedic Wisdom for Your Practice
          </span>
        </div>
      </div>
    </div>
  );
}
