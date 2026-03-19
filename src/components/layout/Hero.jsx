import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Calendar, Users, ChevronLeft, ChevronRight, AlertCircle, Plus, Minus } from 'lucide-react';
import { Button } from '../ui/Button';
import { AdvancedDatePicker } from '../ui/AdvancedDatePicker';

// Simulated Booked Dates (Unavailability DB)
const bookedDatesArray = [
  { location: 'Maldives', start: new Date('2026-03-25'), end: new Date('2026-03-28') },
  { location: 'Swiss Alps', start: new Date('2026-04-05'), end: new Date('2026-04-10') },
];

export const Hero = ({ onSearchClick }) => {
  const [activeTab, setActiveTab] = useState(null); // 'location' | 'guests' | null
  const [location, setLocation] = useState('');
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [isFlexible, setIsFlexible] = useState(false);
  const [flexString, setFlexString] = useState('');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [error, setError] = useState('');

  const widgetRef = useRef(null);

  // Click outside to close tabs
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (widgetRef.current && !widgetRef.current.contains(event.target)) {
        setActiveTab(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = () => {
    setError('');
    if (!location) {
      setError('Please select a destination.');
      setActiveTab('location');
      return;
    }
    if (!startDate || !endDate) {
      setError('Please select a valid date range.');
      setActiveTab('checkin');
      return;
    }
    if (adults + children === 0) {
      setError('Please add at least 1 guest.');
      setActiveTab('guests');
      return;
    }
    
    // Simulate Booking Search Validations
    const conflict = bookedDatesArray.find(
      b => b.location.toLowerCase() === location.toLowerCase() && 
      ((startDate <= b.end && startDate >= b.start) || (endDate >= b.start && endDate <= b.end))
    );

    if (conflict) {
      setError('Sorry, these dates are unavailable for this location.');
      return;
    }

    if (onSearchClick) onSearchClick({ location, startDate, endDate, guests: adults + children });
  };

  const locations = ['Maldives', 'Swiss Alps', 'New York', 'Bali'];

  // Calendar logic
  const [calDate, setCalDate] = useState(new Date());
  const year = calDate.getFullYear();
  const month = calDate.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  const handleDayClick = (day) => {
    const selected = new Date(year, month, day);
    
    // Prevent past or blocked selection dynamically
    if (selected < new Date(new Date().setHours(0,0,0,0))) return;
    
    // Select logic: range selection
    if (!startDate || (startDate && endDate)) {
      setStartDate(selected);
      setEndDate(null);
    } else {
      if (selected < startDate) {
        setStartDate(selected);
        setEndDate(null);
      } else {
        // Enforce valid continuous range
        const hasBlock = bookedDatesArray.some(b => 
           b.location.toLowerCase() === location.toLowerCase() &&
           b.start >= startDate && b.start <= selected
        );

        if (hasBlock) {
          setError('Range contains unavailable dates. Try again.');
          setStartDate(selected);
          setEndDate(null);
        } else {
          setEndDate(selected);
          setActiveTab('guests'); // Auto proceed
        }
      }
    }
  };

  const isPast = (day) => new Date(year, month, day) < new Date(new Date().setHours(0,0,0,0));
  const isBlocked = (day) => {
    if (!location) return false;
    return bookedDatesArray.some(b => {
      const d = new Date(year, month, day);
      return b.location.toLowerCase() === location.toLowerCase() && d >= b.start && d <= b.end;
    });
  };
  const isSelected = (day) => {
    const d = new Date(year, month, day).getTime();
    const startObj = startDate ? new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate()).getTime() : null;
    const endObj = endDate ? new Date(endDate.getFullYear(), endDate.getMonth(), endDate.getDate()).getTime() : null;
    return d === startObj || d === endObj;
  };
  const isBetween = (day) => {
    const d = new Date(year, month, day).getTime();
    if (startDate && endDate) {
      const s = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate()).getTime();
      const e = new Date(endDate.getFullYear(), endDate.getMonth(), endDate.getDate()).getTime();
      return d > s && d < e;
    }
    return false;
  };

  return (
    <div className="relative h-screen w-full flex items-center justify-center text-center" style={{ zIndex: 0 }}>
      {/* 1. Static High-Quality Background */}
      <img 
        src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1920&q=80" 
        className="absolute inset-0 object-cover w-full h-full z-0 pointer-events-none" 
        alt="Luxury Ocean Hotel"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/60 z-0 pointer-events-none"></div>

      {/* Hero Content */}
      <div className="relative z-[1] flex flex-col items-center w-full max-w-4xl px-4 mt-20 pointer-events-none">
        <span className="text-[#C9A45C] text-xs font-bold uppercase tracking-[0.2em] mb-4 font-sans drop-shadow-sm">
          Find Your Next Luxury Stay
        </span>

        <h1 className="text-4xl md:text-7xl font-bold font-sans drop-shadow-lg leading-tight text-white mb-4">
          Where luxury meets comfort
        </h1>

        <p className="text-base font-light text-[#E5E5E5] max-w-lg mx-auto leading-relaxed drop-shadow-md mb-8">
          Discover handpicked premium stays designed for unforgettable experiences.
        </p>

        <div className="flex gap-4 mb-20 pointer-events-auto">
          <Button 
            onClick={() => {
               try { 
                 if (!localStorage.getItem('nestly_user')) {
                   window.location.href = '/login';
                 } else {
                   window.location.href = '/search';
                 }
               } catch (e) {} 
            }}
            className="px-8 py-3.5 bg-[#C9A45C] hover:bg-[#B39250] text-white rounded-full text-xs font-bold uppercase tracking-wider transition-all shadow-lg hover:shadow-xl active:scale-95 cursor-pointer"
          >
            Book Now
          </Button>
          <Button 
            onClick={() => {
               try { window.location.href = '/search'; } catch (e) {} 
            }}
            className="px-8 py-3.5 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white border border-white/20 rounded-full text-xs font-bold uppercase tracking-wider transition-all active:scale-95 cursor-pointer"
          >
            Explore Hotels
          </Button>
        </div>

        {/* Smart Search Interface */}
        <div ref={widgetRef} className="relative w-full max-w-3xl pointer-events-auto">
          {error && (
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-red-500 text-white px-4 py-2 rounded-full text-xs font-medium flex items-center gap-2 shadow-lg animate-pulse">
              <AlertCircle size={14} /> {error}
            </div>
          )}

          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-full shadow-2xl flex items-center justify-between w-full p-2 hover:bg-white/20 transition-all duration-300">
            <div className="flex-1 grid grid-cols-3 divide-x divide-white/20">
              
              {/* Location Input */}
              <div 
                onClick={() => setActiveTab('location')}
                className={`px-6 py-3 cursor-pointer rounded-l-full transition-all text-left relative ${activeTab === 'location' ? 'bg-white/20 shadow-inner' : 'hover:bg-white/10'}`}
              >
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#C9A45C] mb-0.5">Location</p>
                <input 
                  type="text" 
                  value={location} 
                  onChange={(e) => setLocation(e.target.value)} 
                  placeholder="Where to?" 
                  className="bg-transparent text-white text-sm font-light outline-none w-full placeholder:text-white/60"
                  readOnly={activeTab !== 'location'}
                />
              </div>

              {/* Date Input */}
              <div 
                onClick={() => setIsDatePickerOpen(true)}
                className={`px-6 py-3 cursor-pointer transition-all text-left relative ${isDatePickerOpen ? 'bg-white/20 shadow-inner' : 'hover:bg-white/10'}`}
              >
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#C9A45C] mb-0.5">Dates</p>
                <p className="text-sm text-white font-light truncate">
                  {isFlexible ? flexString : (
                     startDate ? `${startDate.toLocaleDateString('en-US', {month:'short', day:'numeric'})}${endDate ? ` - ${endDate.toLocaleDateString('en-US', {month:'short', day:'numeric'})}` : ''}` : 'Add dates'
                  )}
                </p>
              </div>

              {/* Guests Input */}
              <div 
                onClick={() => setActiveTab('guests')}
                className={`px-6 py-3 cursor-pointer rounded-r-full transition-all text-left relative ${activeTab === 'guests' ? 'bg-white/20 shadow-inner' : 'hover:bg-white/10'}`}
              >
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#C9A45C] mb-0.5">Guests</p>
                <p className="text-sm text-white font-light">
                  {adults + children === 0 ? 'Add guests' : `${adults + children} guests`}
                </p>
              </div>
            </div>

            <Button onClick={handleSearch} className="rounded-full bg-[#C9A45C] hover:bg-[#B39250] p-4 shadow-lg m-1 border-none text-white active:scale-95 transition-transform flex items-center justify-center min-w-[56px] min-h-[56px]">
              <Search size={20} strokeWidth={2.5} />
            </Button>
          </div>

          {/* ACTIVE DROPDOWNS POPUP */}
          {activeTab && (
            <div className="absolute top-[80px] left-0 md:left-auto md:w-[400px] bg-white border border-border rounded-airbnb-lg shadow-airbnb-hover p-6 text-left text-text-primary z-50">
              
              {/* LOCATION TAB */}
              {activeTab === 'location' && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-text-secondary mb-3">Popular Destinations</h4>
                  <div className="flex flex-col gap-1">
                    {locations.filter(l => l.toLowerCase().includes(location.toLowerCase())).map((loc, i) => (
                      <div 
                        key={i} 
                        onClick={() => { setLocation(loc); setActiveTab('guests'); setError(''); }} 
                        className="flex items-center gap-3 p-3 hover:bg-background-secondary rounded-xl cursor-pointer transition-all"
                      >
                        <div className="bg-background-secondary p-2 rounded-lg text-text-secondary"><MapPin size={16} /></div>
                        <span className="font-medium text-sm text-text-primary">{loc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* GUESTS TAB */}
              {activeTab === 'guests' && (
                <div className="flex flex-col gap-6">
                  <div className="flex justify-between items-center border-b border-border pb-4">
                    <div>
                      <h4 className="font-semibold text-sm">Adults</h4>
                      <p className="text-xs text-text-secondary">Ages 13 or above</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <button onClick={() => setAdults(Math.max(1, adults - 1))} className={`p-1.5 rounded-full border ${adults <= 1 ? 'border-border text-border cursor-not-allowed' : 'border-text-secondary text-text-secondary hover:border-text-primary hover:text-text-primary'}`}><Minus size={16} /></button>
                      <span className="w-4 text-center text-sm">{adults}</span>
                      <button onClick={() => setAdults(adults + 1)} className="p-1.5 rounded-full border border-text-secondary text-text-secondary hover:border-text-primary hover:text-text-primary"><Plus size={16} /></button>
                    </div>
                  </div>
                  <div className="flex justify-between items-center pb-2">
                    <div>
                      <h4 className="font-semibold text-sm">Children</h4>
                      <p className="text-xs text-text-secondary">Ages 2-12</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <button onClick={() => setChildren(Math.max(0, children - 1))} className={`p-1.5 rounded-full border ${children <= 0 ? 'border-border text-border cursor-not-allowed' : 'border-text-secondary text-text-secondary hover:border-text-primary hover:text-text-primary'}`}><Minus size={16} /></button>
                      <span className="w-4 text-center text-sm">{children}</span>
                      <button onClick={() => setChildren(children + 1)} className="p-1.5 rounded-full border border-text-secondary text-text-secondary hover:border-text-primary hover:text-text-primary"><Plus size={16} /></button>
                    </div>
                  </div>
                </div>
              )}

            </div>
          )}
        </div>
      </div>
      
      <AdvancedDatePicker 
        isOpen={isDatePickerOpen}
        onClose={() => setIsDatePickerOpen(false)}
        startDate={startDate}
        endDate={endDate}
        onSelectDates={({ startDate, endDate, isFlexible, flexString }) => {
          setStartDate(startDate);
          setEndDate(endDate);
          if (isFlexible) {
            setIsFlexible(true);
            setFlexString(flexString);
          } else {
            setIsFlexible(false);
          }
          setActiveTab('guests');
        }}
      />
    </div>
  );
};
