
import React from 'react';
import BottomNav from './BottomNav';
import CategoryFilter from './CategoryFilter';
import { DealCategory } from '../types';
import { Tag } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeView: 'feed' | 'map' | 'favorites';
  setActiveView: (view: 'feed' | 'map' | 'favorites') => void;
  activeCategory: DealCategory | 'All';
  setActiveCategory: (category: DealCategory | 'All') => void;
  showFilters: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, activeView, setActiveView, activeCategory, setActiveCategory, showFilters }) => {
  return (
    <div className="h-full flex flex-col bg-gray-100">
      <header className="bg-white shadow-md p-4 flex items-center space-x-2 fixed top-0 w-full max-w-md z-10">
        <Tag className="h-8 w-8 text-indigo-600" />
        <h1 className="text-2xl font-bold text-gray-800 tracking-tight">DealHunter</h1>
      </header>
      
      {showFilters && (
        <div className="pt-20 fixed top-0 w-full max-w-md z-10 bg-white shadow-sm">
           <CategoryFilter activeCategory={activeCategory} onSelectCategory={setActiveCategory} />
        </div>
      )}

      <main className={`flex-grow overflow-y-auto ${showFilters ? 'pt-32' : 'pt-20'} pb-16`}>
        {children}
      </main>
      
      <BottomNav activeView={activeView} setActiveView={setActiveView} />
    </div>
  );
};

export default Layout;
