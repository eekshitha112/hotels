import React, { useState } from 'react';
import { Navbar } from '../components/layout/Navbar';
import { BottomNav } from '../components/layout/BottomNav';
import { Categories } from '../components/layout/Categories';
import { HotelCard } from '../components/ui/HotelCard';
import { dummyHotels } from '../utils/mockData';
import { Link } from 'react-router-dom';

// New Section Imports
import { Hero } from '../components/layout/Hero';
import { Experiences } from '../components/layout/Experiences';
import { WhyChooseUs } from '../components/layout/WhyChooseUs';
import { Testimonials } from '../components/layout/Testimonials';
import { Newsletter } from '../components/layout/Newsletter';
import { Footer } from '../components/layout/Footer';
export const LandingPage = () => {
  const [filteredHotels, setFilteredHotels] = useState(dummyHotels);

  const handleSearchClick = (searchParams) => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
    if (searchParams.location) {
      const results = dummyHotels.filter(h => h.location.toLowerCase().includes(searchParams.location.toLowerCase()));
      setFilteredHotels(results);
    }
  };

  return (
    <div className="bg-white min-h-screen pb-24 md:pb-0">
      <Navbar />
      
      {/* Hero Section */}
      <Hero onSearchClick={handleSearchClick} />

      <main className="px-4 md:px-12 py-16 max-w-7xl mx-auto mt-12">

        {/* Featured Listings Header */}
        <div className="mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-text-primary tracking-tight font-sans">
            {filteredHotels.length > 0 ? 'Featured escapes' : 'No available estates found'}
          </h2>
        </div>

        {/* Featured Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredHotels.map(hotel => (
            <Link to={`/hotel/${hotel.id}`} key={hotel.id}>
              <div className="relative">
                {hotel.id === 1 && (
                  <span className="absolute top-2 left-2 z-10 bg-white/90 backdrop-blur-sm shadow-sm px-2.5 py-1 rounded-full text-[10px] font-bold text-primary uppercase border border-border">
                    Luxury Pick
                  </span>
                )}
                {hotel.id === 2 && (
                  <span className="absolute top-2 left-2 z-10 bg-primary backdrop-blur-sm shadow-sm px-2.5 py-1 rounded-full text-[10px] font-bold text-white uppercase border border-primary">
                    Trending
                  </span>
                )}
                <HotelCard hotel={hotel} />
              </div>
            </Link>
          ))}
        </div>
      </main>

      {/* Experience Section */}
      <Experiences />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Testimonials */}
      <Testimonials />

      {/* Newsletter */}
      <Newsletter />

      {/* Footer */}
      <Footer />

      {/* Mobile Nav */}
      <BottomNav />
    </div>
  );
};
