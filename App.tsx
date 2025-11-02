
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Deal, DealCategory } from './types';
import { fetchDeals } from './services/geminiService';
import Layout from './components/Layout';
import FeedView from './components/FeedView';
import MapView from './components/MapView';
import DealModal from './components/DealModal';
import { Dna } from 'lucide-react';
import FavoritesView from './components/FavoritesView';

const App: React.FC = () => {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [location, setLocation] = useState<GeolocationCoordinates | null>(null);
  const [activeView, setActiveView] = useState<'feed' | 'map' | 'favorites'>('feed');
  const [selectedDeal, setSelectedDeal] = useState<Deal | null>(null);
  const [activeCategory, setActiveCategory] = useState<DealCategory | 'All'>('All');
  const [favorites, setFavorites] = useState<string[]>(() => {
    const savedFavorites = localStorage.getItem('dealHunterFavorites');
    return savedFavorites ? JSON.parse(savedFavorites) : [];
  });
  
  useEffect(() => {
    localStorage.setItem('dealHunterFavorites', JSON.stringify(favorites));
  }, [favorites]);
  
  const toggleFavorite = useCallback((dealId: string) => {
    setFavorites(prev => 
      prev.includes(dealId) ? prev.filter(id => id !== dealId) : [...prev, dealId]
    );
  }, []);

  useEffect(() => {
    const getDeals = async (coords: GeolocationCoordinates | null) => {
      try {
        setIsLoading(true);
        setError(null);
        // Pass latitude and longitude to fetchDeals if you want location-specific generation
        const fetchedDeals = await fetchDeals(coords?.latitude, coords?.longitude);
        setDeals(fetchedDeals);
      } catch (err) {
        setError('Failed to fetch deals. Please try again later.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation(position.coords);
        getDeals(position.coords);
      },
      (error) => {
        console.warn(`Geolocation error: ${error.message}`);
        // Fetch generic deals if location is denied
        getDeals(null);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  }, []);

  const filteredDeals = useMemo(() => {
    if (activeCategory === 'All') {
      return deals;
    }
    return deals.filter(deal => deal.category === activeCategory);
  }, [deals, activeCategory]);
  
  const favoriteDeals = useMemo(() => {
    return deals.filter(deal => favorites.includes(deal.id));
  }, [deals, favorites]);

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-full pt-20">
          <Dna className="h-16 w-16 animate-spin text-indigo-600" />
          <p className="mt-4 text-lg font-medium text-gray-700">Hunting for the best deals near you...</p>
        </div>
      );
    }

    if (error) {
      return <div className="text-center text-red-500 pt-20">{error}</div>;
    }

    switch (activeView) {
      case 'feed':
        return <FeedView deals={filteredDeals} onSelectDeal={setSelectedDeal} onToggleFavorite={toggleFavorite} favorites={favorites} />;
      case 'map':
        return <MapView deals={filteredDeals} onSelectDeal={setSelectedDeal} userLocation={location} />;
      case 'favorites':
        return <FavoritesView deals={favoriteDeals} onSelectDeal={setSelectedDeal} onToggleFavorite={toggleFavorite} favorites={favorites} />;
      default:
        return <FeedView deals={filteredDeals} onSelectDeal={setSelectedDeal} onToggleFavorite={toggleFavorite} favorites={favorites} />;
    }
  };

  return (
    <div className="h-screen w-screen max-w-md mx-auto bg-white shadow-lg flex flex-col">
       <Layout 
         activeView={activeView} 
         setActiveView={setActiveView}
         activeCategory={activeCategory}
         setActiveCategory={setActiveCategory}
         showFilters={activeView === 'feed'}
       >
        <div className="flex-grow overflow-y-auto">
          {renderContent()}
        </div>
      </Layout>
      {selectedDeal && <DealModal deal={selectedDeal} onClose={() => setSelectedDeal(null)} onToggleFavorite={toggleFavorite} isFavorite={favorites.includes(selectedDeal.id)} />}
    </div>
  );
};

export default App;
