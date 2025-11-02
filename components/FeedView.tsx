
import React from 'react';
import { Deal } from '../types';
import DealCard from './DealCard';

interface FeedViewProps {
  deals: Deal[];
  onSelectDeal: (deal: Deal) => void;
  onToggleFavorite: (dealId: string) => void;
  favorites: string[];
}

const FeedView: React.FC<FeedViewProps> = ({ deals, onSelectDeal, onToggleFavorite, favorites }) => {
  if (deals.length === 0) {
    return (
        <div className="text-center py-10 px-4">
            <h2 className="text-xl font-semibold text-gray-700">No Deals Found</h2>
            <p className="text-gray-500 mt-2">Try selecting a different category or check back later!</p>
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

export default FeedView;
