import React from 'react';
import { Navbar } from '../components/layout/Navbar';
import { BottomNav } from '../components/layout/BottomNav';
import { FilterBar } from '../components/layout/FilterBar';
import { HotelCard } from '../components/ui/HotelCard';
import { dummyHotels } from '../utils/mockData';
import { Link } from 'react-router-dom';

export const SearchPage = () => {
  return (
    <div className="bg-white min-h-screen pb-24 md:pb-0">
      <Navbar />
      <FilterBar />

      <main className="px-4 md:px-12 py-6">
        <p className="text-sm font-medium text-text-primary mb-4">Displaying {dummyHotels.length} places</p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {dummyHotels.map(hotel => (
            <Link to={`/hotel/${hotel.id}`} key={hotel.id}>
              <HotelCard hotel={hotel} />
            </Link>
          ))}
        </div>
      </main>

      <BottomNav />
    </div>
  );
};
