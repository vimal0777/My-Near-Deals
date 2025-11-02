
import React from 'react';
import { DealCategory } from '../types';
import { Utensils, Shirt, Sparkles, Carrot, Clapperboard, Briefcase, Home } from 'lucide-react';

interface CategoryFilterProps {
  activeCategory: DealCategory | 'All';
  onSelectCategory: (category: DealCategory | 'All') => void;
}

const categories = [
  { name: 'All', icon: null },
  { name: DealCategory.FoodAndDrink, icon: Utensils },
  { name: DealCategory.Retail, icon: Shirt },
  { name: DealCategory.Beauty, icon: Sparkles },
  { name: DealCategory.Groceries, icon: Carrot },
  { name: DealCategory.Entertainment, icon: Clapperboard },
  { name: DealCategory.Jobs, icon: Briefcase },
  { name: DealCategory.Rentals, icon: Home },
];

const CategoryFilter: React.FC<CategoryFilterProps> = ({ activeCategory, onSelectCategory }) => {
  return (
    <div className="px-4 py-2">
      <div className="flex space-x-3 overflow-x-auto pb-2 -mx-4 px-4">
        {categories.map((category) => {
          const isActive = activeCategory === category.name;
          const Icon = category.icon;
          return (
            <button
              key={category.name}
              onClick={() => onSelectCategory(category.name)}
              className={`flex-shrink-0 px-4 py-2 text-sm font-semibold rounded-full flex items-center space-x-2 transition-all duration-200 ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {Icon && <Icon className="w-4 h-4" />}
              <span>{category.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryFilter;