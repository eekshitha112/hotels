import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, X, Heart, Clock, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const experiencesData = [
  {
    id: 1,
    category: 'Wellness',
    title: 'Infinity Ocean Pool',
    description: 'Breathtaking infinity pool overlooking the crystal clear ocean waters with full bar service.',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecee?auto=format&fit=crop&w=800&q=80',
    fullDescription: 'Unwind in our signature infinity pool that merges seamlessly with the turquoise horizon. Enjoy panoramic views of the ocean while sipping craft cocktails from our underwater bar seating. Perfect for mornings or sunset dips.',
    features: ['Heated water', 'Towel service', 'Swim-up Bar', 'Ocean View'],
    availability: 'Daily: 7:00 AM - 10:00 PM'
  },
  {
    id: 2,
    category: 'Activities',
    title: 'Modern Fitness Center',
    description: 'Fully equipped wellness center containing cutting edge gym machinery and private trainers.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
    fullDescription: 'Our advanced fitness center incorporates state-of-the-art weights, cardio alignment rigs, and yoga mats. Overlook the garden landscape while breaking a sweat. Private personal training sessions can be booked on-demand.',
    features: ['Cardio Rig', 'Free Weights', 'Private Trainers', 'Yoga Deck'],
    availability: '24/7 Access for Guests'
  },
  {
    id: 3,
    category: 'Wellness',
    title: 'Overwater Luxury Spa',
    description: 'Private calming spaces providing therapeutic massage and traditional aromatherapy wraps.',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80',
    fullDescription: 'Built directly over calm lagoon waters, our spa facility combines traditional holistic healing with modern luxury. Listen to the gentle waves beneath your deck while our therapists melt your stress away.',
    features: ['Couple massage', 'Sauna', 'Hot stone therapy', 'Skincare'],
    availability: 'Daily: 9:00 AM - 8:00 PM'
  },
  {
    id: 4,
    category: 'Dining',
    title: 'Underwater Fine Dining',
    description: 'Five-course gourmet experiences with transparent glass views into active maritime reefs.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    fullDescription: 'Dine five meters beneath the surface surrounded by sea life. Our Michelin-star guest chefs prepare seasonal testing menus made with organic ingredients. Secure reservations 24-hours in advance for guarantees.',
    features: ['5-course menu', 'Wine pairing', 'Transparent Glass', 'Reef views'],
    availability: 'Dinner: 6:30 PM & 9:00 PM seatings'
  },
  {
    id: 5,
    category: 'Activities',
    title: 'Private Beach Access',
    description: 'Direct step channels onto white powder sands mapped securely against coral reserves.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    fullDescription: 'Step straight from your deck into beautiful, soft white sands. Fully curated with private cabanas, daybeds, and dedicated wait staff attending to every beverage requirement with rapid dispatch timing layouts.',
    features: ['Private Cabanas', 'Wait Staff', 'Coral Snorkel', 'Paddleboards'],
    availability: 'Sunrise to Sunset'
  },
  {
    id: 6,
    category: 'Activities',
    title: 'Sunset Yacht Sailing',
    description: 'Guided charter itineraries viewing dolphin channels before docking past coastal ranges.',
    image: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&w=800&q=80',
    fullDescription: 'Set sail into the golden hour aboard our custom luxury yacht. Champagne and appetizers served while navigating local inlets and scenic coastal caves. Accommodates private retreats or shared group excursions.',
    features: ['Open Bar', 'Snacks Included', 'Dolphin Viewing', 'Captain crews'],
    availability: 'Tuesday, Thursday, Saturday: 5:00 PM'
  }
];

export const ExperiencesPage = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedExp, setSelectedExp] = useState(null);

  const filters = ['All', 'Wellness', 'Dining', 'Activities'];

  const filteredData = activeFilter === 'All' 
    ? experiencesData 
    : experiencesData.filter(exp => exp.category === activeFilter);

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 pt-8">
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors font-medium text-sm mb-12 cursor-pointer"
        >
          <ArrowLeft size={16} /> Back to Home
        </button>

        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-5xl font-bold font-sans text-text-primary mb-3">Curated Experiences</h1>
          <p className="text-sm md:text-base text-text-secondary font-light max-w-xl mx-auto">
            Discover luxury amenities, wellness therapeutics, and custom guided adventures available surrounding your premium stay.
          </p>
        </div>

        {/* Filters */}
        <div className="flex justify-center gap-2 mb-12 overflow-x-auto pb-2">
          {filters.map(filter => (
            <button
               key={filter}
               onClick={() => setActiveFilter(filter)}
               className={`px-5 py-2 rounded-full text-xs font-semibold cursor-pointer transition-all ${activeFilter === filter ? 'bg-text-primary text-white' : 'border border-border text-text-secondary hover:border-text-primary hover:text-text-primary'}`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-6 pb-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
         {filteredData.map((exp) => (
            <motion.div 
               key={exp.id}
               layoutId={`exp-card-${exp.id}`}
               onClick={() => setSelectedExp(exp)}
               className="group rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-xl transition-shadow cursor-pointer duration-300"
            >
               <div className="relative aspect-[4/3] overflow-hidden">
                  <img 
                    src={exp.image} 
                    alt={exp.title}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700" 
                  />
                  <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-md p-2 rounded-full text-text-secondary hover:text-red-500 cursor-pointer transition-colors">
                     <Heart size={16} />
                  </div>
                  <span className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-text-primary shadow-sm">
                     {exp.category}
                  </span>
               </div>
               <div className="p-5 text-left">
                  <h3 className="font-bold text-lg text-text-primary mb-1 group-hover:text-[#C9A45C] transition-colors">{exp.title}</h3>
                  <p className="text-xs text-text-secondary font-light leading-relaxed">{exp.description}</p>
               </div>
            </motion.div>
         ))}
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
         {selectedExp && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm px-4" onClick={() => setSelectedExp(null)}>
               <motion.div 
                  layoutId={`exp-card-${selectedExp.id}`}
                  className="bg-white rounded-3xl overflow-hidden max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative"
                  onClick={e => e.stopPropagation()}
               >
                  <button onClick={() => setSelectedExp(null)} className="absolute top-5 right-5 z-10 bg-white/80 backdrop-blur-md p-2 rounded-full text-text-secondary hover:text-text-primary cursor-pointer shadow-md">
                     <X size={18} />
                  </button>

                  <div className="relative aspect-video">
                     <img src={selectedExp.image} alt={selectedExp.title} className="object-cover w-full h-full" />
                  </div>

                  <div className="p-8 text-left">
                     <span className="bg-background-secondary px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-text-primary">
                       {selectedExp.category}
                     </span>
                     <h2 className="text-2xl md:text-3xl font-bold text-text-primary mt-3 mb-4">{selectedExp.title}</h2>
                     <p className="text-sm font-light text-text-secondary leading-relaxed mb-6">{selectedExp.fullDescription}</p>

                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-border pt-6">
                        <div>
                           <h4 className="font-semibold text-sm text-text-primary mb-3 flex items-center gap-2"><Clock size={16} className="text-[#C9A45C]" /> Availability</h4>
                           <p className="text-xs text-text-secondary font-medium">{selectedExp.availability}</p>
                        </div>
                        <div>
                           <h4 className="font-semibold text-sm text-text-primary mb-3 flex items-center gap-1"><MapPin size={16} className="text-[#C9A45C]" /> Key Highlights</h4>
                           <ul className="grid grid-cols-2 gap-2">
                              {selectedExp.features.map(f => (
                                 <li key={f} className="text-[11px] text-text-secondary flex items-center gap-1.5 font-medium">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#C9A45C]" />
                                    {f}
                                 </li>
                              ))}
                           </ul>
                        </div>
                     </div>
                  </div>
               </motion.div>
            </div>
         )}
      </AnimatePresence>
    </div>
  );
};
