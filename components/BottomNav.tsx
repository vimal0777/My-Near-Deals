
import React from 'react';
import { LayoutGrid, Map, Star } from 'lucide-react';

interface BottomNavProps {
  activeView: 'feed' | 'map' | 'favorites';
  setActiveView: (view: 'feed' | 'map' | 'favorites') => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeView, setActiveView }) => {
  const navItems = [
    { id: 'feed', icon: LayoutGrid, label: 'Feed' },
    { id: 'map', icon: Map, label: 'Map' },
    { id: 'favorites', icon: Star, label: 'Favorites' },
  ] as const;

  return (
    <nav className="fixed bottom-0 w-full max-w-md h-16 bg-white border-t border-gray-200 flex justify-around items-center shadow-top z-10">
      {navItems.map((item) => {
        const isActive = activeView === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setActiveView(item.id)}
            className={`flex flex-col items-center justify-center w-full transition-colors duration-200 ${
              isActive ? 'text-indigo-600' : 'text-gray-500 hover:text-indigo-500'
            }`}
          >
            <item.icon className="h-6 w-6" />
            <span className="text-xs font-medium">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

export default BottomNav;
