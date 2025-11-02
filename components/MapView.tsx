
import React from 'react';
import { Deal } from '../types';
import { MapPin } from 'lucide-react';

interface MapViewProps {
  deals: Deal[];
  onSelectDeal: (deal: Deal) => void;
  userLocation: GeolocationCoordinates | null;
}

const MapView: React.FC<MapViewProps> = ({ deals, onSelectDeal, userLocation }) => {
  // This is a simplified map view. In a real app, you'd use a library like Leaflet or Google Maps.
  // We'll normalize coordinates to fit within a 100x100 grid.
  const bounds = deals.reduce((acc, deal) => ({
    minLat: Math.min(acc.minLat, deal.latitude),
    maxLat: Math.max(acc.maxLat, deal.latitude),
    minLng: Math.min(acc.minLng, deal.longitude),
    maxLng: Math.max(acc.maxLng, deal.longitude),
  }), {
    minLat: userLocation?.latitude ?? Infinity, maxLat: userLocation?.latitude ?? -Infinity,
    minLng: userLocation?.longitude ?? Infinity, maxLng: userLocation?.longitude ?? -Infinity,
  });

  if (bounds.minLat === Infinity) {
    // Handle case with no deals or location
    return <div className="p-4 text-center text-gray-500">No location data to display map.</div>;
  }

  const latRange = bounds.maxLat - bounds.minLat || 0.01;
  const lngRange = bounds.maxLng - bounds.minLng || 0.01;

  const getPosition = (lat: number, lng: number) => {
    const top = 100 - ((lat - bounds.minLat) / latRange * 100);
    const left = (lng - bounds.minLng) / lngRange * 100;
    return { top: `${top}%`, left: `${left}%` };
  };

  return (
    <div className="h-full w-full p-4">
      <div className="relative w-full h-full bg-gray-200 rounded-lg overflow-hidden border-4 border-white shadow-inner">
        {/* Simple map-like background pattern */}
        <div 
          className="absolute inset-0 bg-cover" 
          style={{ backgroundImage: "url('https://subtlepatterns.com/patterns/graphy.png')" }}
        ></div>

        {deals.map(deal => {
          const { top, left } = getPosition(deal.latitude, deal.longitude);
          return (
            <button
              key={deal.id}
              onClick={() => onSelectDeal(deal)}
              className="absolute transform -translate-x-1/2 -translate-y-full flex flex-col items-center group"
              style={{ top, left, transition: 'top 0.5s, left 0.5s' }}
            >
              <div className="bg-white p-1 rounded-md shadow-lg text-xs font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity mb-1 transform -translate-y-2 group-hover:-translate-y-1">
                {deal.businessName}
              </div>
              <MapPin className="w-8 h-8 text-red-500 drop-shadow-lg transform group-hover:scale-125 transition-transform" fill="currentColor"/>
            </button>
          );
        })}
        {userLocation && (
           <div 
             className="absolute transform -translate-x-1/2 -translate-y-1/2"
             style={{...getPosition(userLocation.latitude, userLocation.longitude), transition: 'top 0.5s, left 0.5s'}}
           >
              <div className="w-4 h-4 bg-blue-500 rounded-full ring-4 ring-white/50 animate-pulse"></div>
           </div>
        )}
      </div>
    </div>
  );
};

export default MapView;
