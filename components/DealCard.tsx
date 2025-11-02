
import React from 'react';
import { Deal } from '../types';
import { MapPin, Star } from 'lucide-react';

interface DealCardProps {
  deal: Deal;
  onClick: () => void;
  onToggleFavorite: (dealId: string) => void;
  isFavorite: boolean;
}

const DealCard: React.FC<DealCardProps> = ({ deal, onClick, onToggleFavorite, isFavorite }) => {
    
    const handleFavoriteClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        onToggleFavorite(deal.id);
    }
    
  return (
    <div 
        onClick={onClick}
        className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer"
    >
      <div className="relative">
        <img className="w-full h-40 object-cover" src={deal.imageUrl} alt={deal.businessName} />
        <div className="absolute top-2 right-2">
            <button onClick={handleFavoriteClick} className="p-2 bg-white/80 backdrop-blur-sm rounded-full text-yellow-400 hover:text-yellow-500 transition-colors">
                <Star className={`w-6 h-6 ${isFavorite ? 'fill-current' : 'stroke-current'}`} />
            </button>
        </div>
        <div className="absolute bottom-0 left-0 bg-gradient-to-t from-black/60 to-transparent w-full p-4">
          <h3 className="text-white text-xl font-bold">{deal.businessName}</h3>
          <p className="text-indigo-300 text-sm font-semibold">{deal.category}</p>
        </div>
      </div>
      <div className="p-4">
        <p className="text-gray-700 text-lg font-semibold">{deal.discount}</p>
        <p className="text-gray-600 mt-1">{deal.description}</p>
        <div className="flex items-center mt-3 text-sm text-gray-500">
          <MapPin className="w-4 h-4 mr-2" />
          <span>{deal.address}</span>
        </div>
      </div>
    </div>
  );
};

export default DealCard;
