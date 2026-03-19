import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Navbar } from '../components/layout/Navbar';
import { BottomNav } from '../components/layout/BottomNav';
import { Heart, Share, Star, Calendar, ChevronDown, ChevronLeft, MapPin, Gem, Utensils, Wifi, Waves, Droplets, Fan, Car, MessageCircle, CheckCircle, Clock, Ban, AlertTriangle, ChevronUp, ThumbsUp, ShieldAlert, Users } from 'lucide-react';
import { dummyHotels } from '../utils/mockData';
import { Button } from '../components/ui/Button';

export const DetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const hotel = dummyHotels.find(h => h.id === parseInt(id)) || dummyHotels[0];

  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('1');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // New Food Modifiers
  const [showFoodModal, setShowFoodModal] = useState(false);
  const [selectedMeals, setSelectedMeals] = useState([]);
  const [tempBookingId, setTempBookingId] = useState(null);

  const existingBookings = JSON.parse(localStorage.getItem('nestly_bookings') || '[]');

  const getDays = () => {
    if (!checkIn || !checkOut) return 0;
    const diff = new Date(checkOut) - new Date(checkIn);
    return diff > 0 ? Math.ceil(diff / (1000 * 60 * 60 * 24)) : 0;
  };
  const nights = getDays() || 5;
  const priceInt = parseInt(hotel.price.replace(/,/g, ''));

  const handleReserve = () => {
    setError('');
    setSuccess('');

    if (!localStorage.getItem('nestly_user')) {
      navigate('/login');
      return;
    }

    if (!checkIn || !checkOut) return setError('Please select valid dates and times.');
    if (new Date(checkOut) <= new Date(checkIn)) return setError('Check-out must be after check-in.');
    if (new Date(checkIn) < new Date()) return setError('Cannot book past dates.');

    const start = new Date(checkIn);
    const end = new Date(checkOut);

    const hasConflict = existingBookings.some(b => {
      if (b.hotelId !== hotel.id) return false;
      const bStart = new Date(b.checkIn);
      const bEnd = new Date(b.checkOut);
      return (start < bEnd && end > bStart);
    });

    if (hasConflict) return setError('Room not available for selected dates.');

    setIsSubmitting(true);

    setTimeout(() => {
      const dStart = new Date(checkIn).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
      const dEnd = new Date(checkOut).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
      const newBookingId = '#BK' + Math.floor(1000 + Math.random() * 9000);

      const newBooking = {
        id: newBookingId,
        user: "Guest User",
        email: "guest@nestly.com",
        hotelId: hotel.id,
        hotelName: hotel.name,
        checkIn,
        checkOut,
        dates: `${dStart} - ${dEnd}`,
        guests,
        meals: [],
        status: 'Confirmed',
        total: `₹${(priceInt * nights + 1500).toLocaleString()}`
      };

      localStorage.setItem('nestly_bookings', JSON.stringify([...existingBookings, newBooking]));
      setTempBookingId(newBookingId);
      setIsSubmitting(false);
      setShowFoodModal(true);

    }, 800);
  };

  const handleFoodSkip = () => {
    navigate('/dashboard');
  };

  const handleFoodSave = () => {
    if (selectedMeals.length > 0) {
      const bookings = JSON.parse(localStorage.getItem('nestly_bookings') || '[]');
      const updated = bookings.map(b => b.id === tempBookingId ? { ...b, meals: selectedMeals } : b);
      localStorage.setItem('nestly_bookings', JSON.stringify(updated));
    }
    navigate('/dashboard');
  };

  return (
    <div className="bg-white min-h-screen pb-24 md:pb-0">
      <Navbar />

      <main className="px-4 md:px-16 py-6 max-w-7xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-1 text-sm text-[#2563eb] hover:underline mb-4 w-fit transition-all duration-200 cursor-pointer font-medium"
        >
          <ChevronLeft size={16} /> Back
        </button>

        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold text-text-primary tracking-tight">{hotel.name}</h1>
            <div className="flex items-center gap-4 mt-1 text-sm font-medium">
              <span className="flex items-center gap-1"><Star size={16} fill="currentColor" className="text-primary" /> {hotel.rating}</span>
              <span className="underline cursor-pointer font-light">{hotel.location}</span>
            </div>
          </div>
          <div className="flex gap-2 relative">
            <button onClick={() => setShowShareModal(!showShareModal)} className={`flex items-center gap-2 hover:bg-background-secondary p-2 rounded-lg text-sm font-medium transition-all ${showShareModal ? 'bg-background-secondary' : ''}`}>
              <Share size={16} /> Share
            </button>
            {showShareModal && (
              <div className="absolute top-10 right-28 bg-white border border-border shadow-lg p-3 rounded-xl z-50 text-sm flex flex-col gap-1 w-40">
                <p className="font-bold text-xs text-text-primary px-2 mb-1">Share Escape</p>
                <div className="hover:bg-background-secondary w-full text-left px-2 py-1.5 rounded-lg cursor-pointer">Copy Link</div>
                <div className="hover:bg-background-secondary w-full text-left px-2 py-1.5 rounded-lg cursor-pointer">Email to Friend</div>
              </div>
            )}
            <button onClick={() => setIsWishlisted(!isWishlisted)} className={`flex items-center gap-2 hover:bg-background-secondary p-2 rounded-lg text-sm font-medium transition-all ${isWishlisted ? 'text-primary' : ''}`}>
              <Heart size={16} fill={isWishlisted ? 'currentColor' : 'none'} /> {isWishlisted ? 'Wishlisted' : 'Wishlist'}
            </button>
          </div>
        </div>

        {/* Dynamic Themed Gallery with Guaranteed Loading & Zoom */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2 rounded-airbnb-lg overflow-hidden mb-8 h-[250px] md:h-[450px] animate-fade-in">
          <div className="md:col-span-2 h-full overflow-hidden">
            <img
              src={hotel.image}
              onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800" }}
              className="object-cover w-full h-full hover:scale-105 hover:opacity-95 cursor-pointer transition-transform duration-500 ease-in-out"
              alt="Main Hotel Image"
            />
          </div>
          <div className="hidden md:grid grid-cols-2 grid-rows-2 col-span-2 gap-2 h-full">
            {[
              hotel.id === 1 ? 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=600' :
                hotel.id === 3 ? 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600' :
                  'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=600',

              hotel.id === 1 ? 'https://images.unsplash.com/photo-1544365558-35aa4afcf11f?auto=format&fit=crop&w=600' :
                hotel.id === 3 ? 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600' :
                  'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600',

              hotel.id === 1 ? 'https://images.unsplash.com/photo-1571896349842-25c89424de2d?auto=format&fit=crop&w=600' :
                hotel.id === 3 ? 'https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=600' :
                  'https://images.unsplash.com/photo-1505843513577-22bb7abd5eb1?auto=format&fit=crop&w=600',

              hotel.id === 1 ? 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=600' :
                hotel.id === 3 ? 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600' :
                  'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=600'
            ].map((imgSrc, idx) => (
              <div key={idx} className="overflow-hidden h-full w-full">
                <img
                  src={imgSrc}
                  onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600" }}
                  className="object-cover w-full h-full hover:scale-105 hover:opacity-95 cursor-pointer transition-transform duration-500 ease-in-out"
                  alt={`Sub ${idx}`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Content & Booking widget */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Left: Info */}
          <div className="md:col-span-2">
            <h2 className="text-xl font-semibold mb-1 text-text-primary">Entire villa hosted by Alex</h2>
            <p className="text-sm text-text-secondary mb-6 font-light">4 guests · 2 bedrooms · 2 beds · 2 baths</p>

            {/* 1. Overview Section */}
            <div className="flex items-center gap-4 mb-6 border border-border p-4 rounded-xl shadow-sm">
              <div className="text-center font-bold text-lg leading-tight border-r border-border pr-4">
                {hotel.rating}/10 <span className="block text-[10px] font-light text-text-secondary uppercase mt-0.5">Loved by guests</span>
              </div>
              <div className="text-center font-bold text-lg leading-tight border-r border-border pr-4 px-2">
                Top 10% <span className="block text-[10px] font-light text-text-secondary uppercase mt-0.5">of local stays</span>
              </div>
              <div className="text-xs text-text-secondary pl-2 font-light leading-snug">
                One of the most loved homes on Nestly based on ratings, reviews, and reliability.
              </div>
            </div>

            {/* 2. Highlights Section */}
            <div className="py-6 border-y border-border mb-6">
              <div className="flex items-start gap-4 mb-5">
                <Heart size={24} strokeWidth={1.5} className="text-text-primary flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-text-primary mb-0.5">Loved by couples</h3>
                  <p className="text-text-secondary text-sm font-light">Guests rated the location 9.8/10 for two-person trips.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 mb-5">
                <MapPin size={24} strokeWidth={1.5} className="text-text-primary flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-text-primary mb-0.5">Great location</h3>
                  <p className="text-text-secondary text-sm font-light">100% of recent guests gave the location a 5-star rating.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Gem size={24} strokeWidth={1.5} className="text-text-primary flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-text-primary mb-0.5">Guest favorite</h3>
                  <p className="text-text-secondary text-sm font-light">Highly rated for cleanliness, location, and elegant interior design.</p>
                </div>
              </div>
            </div>

            {/* 3. Property Details Section */}
            <div className="py-6 border-b border-border mb-6">
              <h2 className="text-xl font-bold mb-5 tracking-tight">Property details</h2>
              <div className="flex flex-wrap gap-4 md:gap-14 text-center md:text-left">
                <div>
                  <p className="font-bold text-lg mb-0.5">2</p>
                  <p className="text-sm text-text-secondary font-light">Bedrooms</p>
                </div>
                <div>
                  <p className="font-bold text-lg mb-0.5">2</p>
                  <p className="text-sm text-text-secondary font-light">Bathrooms</p>
                </div>
                <div>
                  <p className="font-bold text-lg mb-0.5">2</p>
                  <p className="text-sm text-text-secondary font-light">Beds</p>
                </div>
                <div>
                  <p className="font-bold text-lg mb-0.5">1,400</p>
                  <p className="text-sm text-text-secondary font-light">Area (sq ft)</p>
                </div>
              </div>
            </div>

            {/* 4. Amenities Section */}
            <div className="py-6 border-b border-border mb-6">
              <h2 className="text-xl font-bold mb-5 tracking-tight">What this place offers</h2>
              <div className="grid grid-cols-2 gap-y-5 gap-x-4 text-[15px] text-text-primary font-light mb-8">
                <div className="flex items-center gap-4"><Utensils size={24} strokeWidth={1.5} className="text-text-secondary" /> Chef's Kitchen</div>
                <div className="flex items-center gap-4"><Wifi size={24} strokeWidth={1.5} className="text-text-secondary" /> Fast Wifi</div>
                <div className="flex items-center gap-4"><Waves size={24} strokeWidth={1.5} className="text-text-secondary" /> Outdoor space</div>
                <div className="flex items-center gap-4"><Droplets size={24} strokeWidth={1.5} className="text-text-secondary" /> Washer & Dryer</div>
                <div className="flex items-center gap-4"><Fan size={24} strokeWidth={1.5} className="text-text-secondary" /> Air conditioning</div>
                <div className="flex items-center gap-4"><Car size={24} strokeWidth={1.5} className="text-text-secondary" /> Free parking</div>
              </div>
              <button className="border border-text-primary text-text-primary font-semibold px-5 py-2.5 rounded-xl hover:bg-background-secondary transition-all cursor-pointer text-sm">
                Show all 24 amenities
              </button>
            </div>

            {/* 5. Explore Area Section (REAL MAP) */}
            <div className="py-6 border-b border-border mb-6">
              <h2 className="text-xl font-bold mb-1 tracking-tight">Where you'll be</h2>
              <p className="text-[15px] font-light text-text-secondary mb-6">{hotel.location} · Exact location provided after booking.</p>

              {/* REAL Google Maps Integration */}
              <div className="w-full h-[350px] bg-background-secondary rounded-xl overflow-hidden mb-8 relative border border-border shadow-sm">
                <iframe
                  title="Hotel Interactive Map"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(hotel.location)}&output=embed`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>

              <div>
                <h3 className="font-semibold text-text-primary mb-4">Explore the area</h3>
                <div className="flex flex-col gap-3.5 text-[15px] font-light">
                  <div className="flex justify-between items-center border-b border-border pb-2"><span className="flex items-center gap-3"><MapPin size={18} className="text-text-secondary" /> City Center</span> <span>5 min walk</span></div>
                  <div className="flex justify-between items-center border-b border-border pb-2"><span className="flex items-center gap-3"><MapPin size={18} className="text-text-secondary" /> Central Beaches</span> <span>10 min drive</span></div>
                  <div className="flex justify-between items-center"><span className="flex items-center gap-3"><MapPin size={18} className="text-text-secondary" /> International Airport</span> <span>25 min drive</span></div>
                </div>
              </div>
            </div>

            {/* 6. About this property */}
            <div className="py-6 border-b border-border mb-6">
              <h2 className="text-xl font-bold mb-5 tracking-tight">About this property</h2>
              <div className="text-text-primary leading-relaxed text-[15px] font-light flex flex-col gap-6">
                <p>Welcome to your perfect luxury escape. {hotel.description} This beautifully crafted property offers a rare combination of elegant design, breathtaking views, and modern comforts, making it the ideal setting for your next retreat.</p>
                <p>Enjoy a wonderful stay in this newly refurbished premium space. All furniture and appliances are brand new and of extremely high quality. High-speed WIFI is available to support remote work setups alongside a dedicated private office space overlooking the surrounding landscapes.</p>
                <p>Whether you're sipping coffee on the expansive private terrace, cooking a chef-grade meal in our fully equipped kitchen, or unwinding in the spa-like soaking tub, every detail has been carefully curated to provide an unforgettable experience for you and your guests.</p>
              </div>
            </div>

            {/* 7. About the Host */}
            <div className="py-6 border-b border-border mb-6 flex flex-col items-start">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center text-xl font-bold shadow-sm">
                  SA
                </div>
                <div>
                  <h2 className="text-xl font-bold tracking-tight">Stay Awhile Villas</h2>
                  <p className="text-sm font-light text-text-secondary">Superhost · Joined in 2021</p>
                </div>
              </div>
              <div className="flex gap-8 mb-6 text-[15px] font-light">
                <div><p className="text-text-secondary mb-1 flex items-center gap-2"><CheckCircle size={16} /> Cleanliness</p><p className="font-bold">4.9/5</p></div>
                <div><p className="text-text-secondary mb-1 flex items-center gap-2"><MessageCircle size={16} /> Communication</p><p className="font-bold">5.0/5</p></div>
                <div><p className="text-text-secondary mb-1 flex items-center gap-2"><Clock size={16} /> Check-in</p><p className="font-bold">4.8/5</p></div>
              </div>
              <p className="text-[15px] text-text-primary mb-6 flex items-center gap-2 font-light"><Utensils size={18} className="text-text-secondary" /> Speaks English, Spanish, French</p>
              <div className="flex gap-4">
                <button className="border border-text-primary text-text-primary font-semibold px-6 py-2.5 rounded-xl hover:bg-background-secondary transition-all cursor-pointer text-sm">Contact host</button>
                <button className="border border-text-primary text-text-primary font-semibold px-6 py-2.5 rounded-xl hover:bg-background-secondary transition-all cursor-pointer text-sm">View profile</button>
              </div>
            </div>

            {/* 8. House Rules & Safety */}
            <div className="py-6 border-b border-border mb-6">
              <h2 className="text-xl font-bold mb-6 tracking-tight">Things to know</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-[15px] font-light">

                <div>
                  <h3 className="font-semibold text-text-primary mb-4">House rules</h3>
                  <div className="flex items-center gap-3 mb-3 text-text-secondary"><Clock size={18} flexshrink={0} /> Check-in: 3:00 PM - 10:00 PM</div>
                  <div className="flex items-center gap-3 mb-3 text-text-secondary"><Clock size={18} flexshrink={0} /> Check-out: 11:00 AM</div>
                  <div className="flex items-center gap-3 mb-3 text-text-secondary"><Users size={18} flexshrink={0} /> Minimum age: 21</div>
                  <div className="flex items-center gap-3 mb-3 text-text-secondary"><Ban size={18} flexshrink={0} /> No smoking</div>
                  <div className="flex items-center gap-3 mb-3 text-text-secondary"><Ban size={18} flexshrink={0} /> No pets</div>
                  <div className="flex items-center gap-3 text-text-secondary"><Ban size={18} flexshrink={0} /> No parties or events</div>
                </div>

                <div>
                  <h3 className="font-semibold text-text-primary mb-4">Important information</h3>
                  <div className="flex items-start gap-3 mb-4 text-text-secondary">
                    <ShieldAlert size={18} className="mt-0.5 flex-shrink-0" />
                    <span>Safety notes: Property features a steep exterior staircase. Not suitable for individuals with mobility issues.</span>
                  </div>
                  <div className="flex items-start gap-3 mb-4 text-text-secondary">
                    <AlertTriangle size={18} className="mt-0.5 flex-shrink-0" />
                    <span>Extra charges: A ₹1,500 cleaning fee is applied consistently to all reservations automatically at checkout.</span>
                  </div>
                  <div className="flex items-start gap-3 text-text-secondary">
                    <CheckCircle size={18} className="mt-0.5 flex-shrink-0" />
                    <span>Verification: Government ID verification is strictly required pre-reservation explicitly protecting locals.</span>
                  </div>
                </div>

              </div>
            </div>

            {/* 9. FAQs */}
            <div className="py-6 border-b border-border mb-6">
              <h2 className="text-xl font-bold mb-6 tracking-tight">Frequently asked questions</h2>
              <div className="flex flex-col gap-4">
                {[
                  { q: "Is it pet-friendly?", a: "Unfortunately, we do not allow pets of any size on this property to respect guests with severe allergies." },
                  { q: "What time is check-in?", a: "Standard check-in is anytime between 3:00 PM and 10:00 PM. We offer automated self check-in via smart locks avoiding friction." },
                  { q: "Where is it located?", a: `Exact coordinates and detailed neighborhood guidance will be actively shared 48 hours prior to your scheduled check-in.` }
                ].map((faq, i) => (
                  <div key={i} className="border border-border rounded-xl p-4 cursor-pointer hover:bg-background-secondary transition-colors" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                    <div className="flex justify-between items-center font-semibold text-[15px]">
                      {faq.q}
                      <ChevronDown size={18} className={`transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`} />
                    </div>
                    {openFaq === i && <div className="mt-3 text-[15px] text-text-secondary font-light leading-relaxed animate-fade-in">{faq.a}</div>}
                  </div>
                ))}
              </div>
            </div>

            {/* 10. Reviews Section */}
            <div id="reviews-section" className="py-6 mb-8 md:mb-12">
              <div className="flex items-center gap-3 mb-6">
                <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2">
                  <Star fill="currentColor" size={24} className="text-text-primary" /> {hotel.rating}
                </h2>
                <div className="text-xl font-bold tracking-tight text-border">·</div>
                <h2 className="text-2xl font-bold tracking-tight">124 reviews</h2>
              </div>

              {/* Category Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-4 mb-8 text-[15px] font-light border-b border-border pb-8">
                <div className="flex items-center justify-between"><div className="w-1/2">Cleanliness</div><div className="w-1/2 flex items-center gap-3"><div className="flex-1 h-1 bg-background-secondary rounded-full overflow-hidden"><div className="bg-text-primary h-full w-[98%]"></div></div><span className="text-xs font-bold w-6 text-right">4.9</span></div></div>
                <div className="flex items-center justify-between"><div className="w-1/2">Location</div><div className="w-1/2 flex items-center gap-3"><div className="flex-1 h-1 bg-background-secondary rounded-full overflow-hidden"><div className="bg-text-primary h-full w-[100%]"></div></div><span className="text-xs font-bold w-6 text-right">5.0</span></div></div>
                <div className="flex items-center justify-between"><div className="w-1/2">Check-in</div><div className="w-1/2 flex items-center gap-3"><div className="flex-1 h-1 bg-background-secondary rounded-full overflow-hidden"><div className="bg-text-primary h-full w-[96%]"></div></div><span className="text-xs font-bold w-6 text-right">4.8</span></div></div>
                <div className="flex items-center justify-between"><div className="w-1/2">Communication</div><div className="w-1/2 flex items-center gap-3"><div className="flex-1 h-1 bg-background-secondary rounded-full overflow-hidden"><div className="bg-text-primary h-full w-[100%]"></div></div><span className="text-xs font-bold w-6 text-right">5.0</span></div></div>
              </div>

              {/* Guest Photos */}
              <div className="mb-8">
                <h3 className="font-semibold mb-4 text-[15px]">Guest uploaded photos</h3>
                <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
                  <img src="https://images.unsplash.com/photo-1590490360182-c33d57733427?w=300" className="w-24 h-24 rounded-lg object-cover flex-shrink-0 border border-border hover:opacity-90 cursor-pointer transition-opacity" alt="Guest capture" />
                  <img src="https://images.unsplash.com/photo-1582719478250-c894099f72b2?w=300" className="w-24 h-24 rounded-lg object-cover flex-shrink-0 border border-border hover:opacity-90 cursor-pointer transition-opacity" alt="Guest capture" />
                  <img src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=300" className="w-24 h-24 rounded-lg object-cover flex-shrink-0 border border-border hover:opacity-90 cursor-pointer transition-opacity" alt="Guest capture" />
                  <img src="https://images.unsplash.com/photo-1549294413-26f195200c16?w=300" className="w-24 h-24 rounded-lg object-cover flex-shrink-0 border border-border hover:opacity-90 cursor-pointer transition-opacity" alt="Guest capture" />
                </div>
              </div>

              {/* Individual Reviews */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold shadow-sm">SM</div>
                    <div><p className="font-semibold text-[15px]">Sarah Miller</p><p className="text-xs text-text-secondary font-light">March 2026 · 1 week stay</p></div>
                  </div>
                  <p className="text-[15px] font-light leading-relaxed text-text-primary tracking-wide">"Absolutely stunning property! The photos don't do it justice. The attention to detail is incredible and the hosts communicated perfectly. Check-in was an absolute breeze. Will return without hesitation!"</p>
                </div>
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold shadow-sm">JD</div>
                    <div><p className="font-semibold text-[15px]">John Davis</p><p className="text-xs text-text-secondary font-light">February 2026 · Weekend getaway</p></div>
                  </div>
                  <p className="text-[15px] font-light leading-relaxed text-text-primary tracking-wide">"Perfect location and wonderfully clean. We spent most of our time out on the terrace admiring the surrounding landscape. If you're looking for a peaceful escape, this is it."</p>
                </div>
              </div>
              <button onClick={() => document.getElementById('reviews-section')?.scrollIntoView({ behavior: 'smooth' })} className="mt-8 border border-text-primary text-text-primary font-semibold px-6 py-3 rounded-xl hover:bg-background-secondary transition-all cursor-pointer text-sm tracking-wide">Show all 124 reviews</button>
            </div>
          </div>
          {/* Right: Booking Box */}
          <div className="relative">
            <div className="sticky top-[100px] border border-border rounded-airbnb-lg p-6 shadow-airbnb bg-white">
              <div className="flex justify-between items-baseline mb-4">
                <span className="text-xl font-bold">₹{hotel.price} <span className="font-light text-sm text-text-secondary">night</span></span>
                <span className="flex items-center gap-1 text-xs font-semibold"><Star size={14} fill="currentColor" className="text-primary" /> {hotel.rating}</span>
              </div>

              {error && <div className="bg-red-50 text-red-600 border border-red-200 p-3 rounded-lg text-sm font-medium mb-4 text-center">{error}</div>}
              {success && <div className="bg-green-50 text-green-700 border border-green-200 p-3 rounded-lg text-sm font-medium mb-4 text-center">{success}</div>}

              <div className="border border-border rounded-xl mb-4 overflow-hidden focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
                <div className="grid grid-cols-2 border-b border-border">
                  <div className="p-3 border-r border-border hover:bg-background-secondary transition-all">
                    <label className="uppercase text-[9px] font-bold text-text-primary block mb-0.5">Check-In</label>
                    <input type="datetime-local" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className="w-full text-xs text-text-secondary bg-transparent outline-none cursor-pointer" />
                  </div>
                  <div className="p-3 hover:bg-background-secondary transition-all">
                    <label className="uppercase text-[9px] font-bold text-text-primary block mb-0.5">Checkout</label>
                    <input type="datetime-local" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} className="w-full text-xs text-text-secondary bg-transparent outline-none cursor-pointer" />
                  </div>
                </div>
                <div className="p-3 hover:bg-background-secondary flex justify-between items-center transition-all bg-transparent relative">
                  <div className="w-full">
                    <label className="uppercase text-[9px] font-bold text-text-primary block mb-0.5">Guests</label>
                    <select value={guests} onChange={(e) => setGuests(e.target.value)} className="w-full text-xs text-text-secondary bg-transparent outline-none cursor-pointer appearance-none">
                      <option value="1">1 guest</option>
                      <option value="2">2 guests</option>
                      <option value="3">3 guests</option>
                      <option value="4">4 guests</option>
                      <option value="5+">5+ guests</option>
                    </select>
                  </div>
                  <ChevronDown size={14} className="pointer-events-none text-text-secondary absolute right-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <Button
                onClick={handleReserve}
                disabled={isSubmitting || !checkIn || !checkOut || nights <= 0}
                className={`w-full py-3 text-sm font-semibold mb-3 ${isSubmitting || !checkIn || !checkOut || nights <= 0 ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {isSubmitting ? 'Confirming...' : 'Reserve'}
              </Button>

              <p className="text-center text-xs text-text-secondary mb-4">You won't be charged yet</p>

              <div className="flex justify-between text-sm text-text-primary mb-2 font-light">
                <span className="underline">₹{hotel.price} x {nights} nights</span>
                <span>₹{(parseInt(hotel.price.replace(/,/g, '')) * nights).toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm text-text-primary mb-2 border-b border-border pb-3 font-light">
                <span className="underline">Cleaning fee</span>
                <span>₹1,500</span>
              </div>

              <div className="flex justify-between font-bold text-[15px] mt-4">
                <span>Total before taxes</span>
                <span>₹{(parseInt(hotel.price.replace(/,/g, '')) * nights + 1500).toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Food Selection Modal */}
      {showFoodModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-airbnb-lg p-6 max-w-sm w-full relative animate-fade-in shadow-xl">
            <h2 className="text-xl font-bold text-text-primary mb-1">Stay Confirmed!</h2>
            <p className="text-sm text-text-secondary mb-6 font-light">Would you like to reserve daily meals alongside your booking?</p>

            {(() => {
              const h = new Date(checkIn).getHours();
              let suggest = null;
              if (h >= 6 && h <= 11) suggest = 'Breakfast';
              else if (h >= 12 && h <= 16) suggest = 'Lunch';
              else if (h >= 18 && h <= 22) suggest = 'Dinner';

              return (
                <div className="flex flex-col gap-3">
                  {['Breakfast', 'Lunch', 'Dinner'].map(meal => (
                    <label key={meal} className="flex items-center justify-between border border-border p-3 rounded-lg cursor-pointer hover:bg-background-secondary transition-all">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          className="w-4 h-4 accent-primary"
                          checked={selectedMeals.includes(meal)}
                          onChange={(e) => {
                            if (e.target.checked) setSelectedMeals([...selectedMeals, meal]);
                            else setSelectedMeals(selectedMeals.filter(m => m !== meal));
                          }}
                        />
                        <div className="flex flex-col">
                          <span className="text-sm font-semibold">{meal}</span>
                          {suggest === meal && <span className="text-[10px] bg-primary/10 text-primary w-fit px-1.5 py-0.5 rounded-md font-bold uppercase tracking-wider mt-0.5">Suggested</span>}
                        </div>
                      </div>
                      <span className="text-xs text-text-secondary font-bold">₹500 / night</span>
                    </label>
                  ))}
                </div>
              );
            })()}

            <div className="flex gap-2 mt-6">
              <Button onClick={handleFoodSkip} className="flex-1 bg-background-secondary text-text-primary border border-border hover:bg-border">Skip</Button>
              <Button onClick={handleFoodSave} className="flex-1">{selectedMeals.length > 0 ? `Save Meals` : `Done`}</Button>
            </div>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
};
