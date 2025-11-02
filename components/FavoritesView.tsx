
import React from 'react';
import { Deal } from '../types';
import DealCard from './DealCard';
import { Star } from 'lucide-react';

interface FavoritesViewProps {
  deals: Deal[];
  onSelectDeal: (deal: Deal) => void;
  onToggleFavorite: (dealId: string) => void;
  favorites: string[];
}

const FavoritesView: React.FC<FavoritesViewProps> = ({ deals, onSelectDeal, onToggleFavorite, favorites }) => {
  if (deals.length === 0) {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center py-10 px-4">
            <Star className="w-16 h-16 text-yellow-400 mb-4" />
            <h2 className="text-xl font-semibold text-gray-700">No Favorites Yet</h2>
            <p className="text-gray-500 mt-2">Tap the star on any deal to save it for later!</p>
        </div>
    );
  }
  
  return (
    <div className="p-4 space-y-4">
      {deals.map(deal => (
        <DealCard 
          key={deal.id} 
          deal={deal} 
          onClick={() => onSelectDeal(deal)} 
          onToggleFavorite={onToggleFavorite}
          isFavorite={favorites.includes(deal.id)}
        />
      ))}
    </div>
  );
};

export default FavoritesView;
