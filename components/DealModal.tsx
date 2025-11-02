
import React from 'react';
import { Deal, DealCategory } from '../types';
import QRCode from 'react-qr-code';
import { X, Share2, Star, MapPin } from 'lucide-react';

interface DealModalProps {
  deal: Deal;
  onClose: () => void;
  onToggleFavorite: (dealId: string) => void;
  isFavorite: boolean;
}

const DealModal: React.FC<DealModalProps> = ({ deal, onClose, onToggleFavorite, isFavorite }) => {
    
  const renderContent = () => {
    switch (deal.category) {
      case DealCategory.Jobs:
        return (
          <div className="bg-gray-50 p-6 rounded-lg flex flex-col items-center">
            <p className="text-lg font-semibold text-gray-800 mb-4">Interested in this position?</p>
            <button className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 transition-colors">
              Apply Now
            </button>
            <p className="text-xs text-gray-500 mt-4 text-center">This would typically take you to an external application page.</p>
          </div>
        );
      case DealCategory.Rentals:
        return (
          <div className="bg-gray-50 p-6 rounded-lg flex flex-col items-center">
            <p className="text-lg font-semibold text-gray-800 mb-4">Want to learn more?</p>
            <button className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 transition-colors">
              Contact Agent
            </button>
            <p className="text-xs text-gray-500 mt-4 text-center">Check availability and schedule a viewing.</p>
          </div>
        );
      default: // For all other deal categories
        return (
          <div className="bg-gray-50 p-6 rounded-lg flex flex-col items-center">
            <p className="text-lg font-semibold text-gray-800 mb-4">Redeem in-store</p>
            <div className="bg-white p-4 rounded-lg shadow-md">
              <QRCode value={`DEALHUNTER_DEAL_${deal.id}`} size={160} />
            </div>
            <p className="text-xs text-gray-500 mt-4">Show this QR code at checkout</p>
          </div>
        );
    }
  };
    
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-md max-h-[90vh] flex flex-col relative animate-fade-in-up">
        <div className="absolute top-0 right-0 p-3 z-10">
          <button onClick={onClose} className="p-2 bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200 transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="overflow-y-auto">
          <img src={deal.imageUrl} alt={deal.businessName} className="w-full h-48 object-cover rounded-t-2xl" />

          <div className="p-6">
            <span className="text-sm font-semibold bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full">{deal.category}</span>
            <h2 className="text-3xl font-bold text-gray-900 mt-3">{deal.businessName}</h2>
            
            <div className="flex items-center mt-2 text-gray-500">
              <MapPin className="w-4 h-4 mr-2" />
              <span>{deal.address}</span>
            </div>

            <div className="my-6 text-center">
              <p className="text-lg text-gray-600">{deal.description}</p>
              <p className="text-5xl font-extrabold text-indigo-600 my-4 tracking-tight">{deal.discount}</p>
            </div>
            
            {renderContent()}

          </div>
        </div>
        
        <div className="flex-shrink-0 p-4 border-t border-gray-200 bg-gray-50 rounded-b-2xl flex justify-around">
          <button 
            onClick={() => onToggleFavorite(deal.id)}
            className={`flex items-center space-x-2 px-6 py-3 rounded-full font-semibold transition-colors ${
              isFavorite 
                ? 'bg-yellow-100 text-yellow-600'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            <Star className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
            <span>{isFavorite ? 'Favorited' : 'Favorite'}</span>
          </button>
          <button className="flex items-center space-x-2 px-6 py-3 rounded-full font-semibold bg-gray-200 text-gray-700 hover:bg-gray-300 transition-colors">
            <Share2 className="w-5 h-5" />
            <span>Share</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DealModal;