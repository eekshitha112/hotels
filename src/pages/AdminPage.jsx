import React, { useState } from 'react';
import { LayoutDashboard, BookOpen, Hotel, Users, Settings, Globe, Menu, X, ArrowLeft, DollarSign, CalendarCheck, Home } from 'lucide-react';
import { dummyHotels } from '../utils/mockData';
import { Button } from '../components/ui/Button';

// Mock DB Initializations
const initialBookings = [
  { id: '#BK1024', user: 'Alex Morgan', email: 'alex@m.com', hotelId: 1, hotelName: 'The Glasshouse', guests: 2, dates: 'Mar 18 - Mar 22', status: 'Confirmed', total: '₹180,000' },
  { id: '#BK1023', user: 'Sarah Jenkins', email: 'sarah@j.com', hotelId: 2, hotelName: 'Rustic Cabin', guests: 4, dates: 'Apr 2 - Apr 7', status: 'Confirmed', total: '₹160,000' },
  { id: '#BK1022', user: 'Michael Chen', email: 'mike@c.com', hotelId: 3, hotelName: 'Modern Loft', guests: 1, dates: 'Mar 25 - Mar 28', status: 'Cancelled', total: '₹84,000' },
];

const initialUsers = [
  { id: 1, name: 'Alex Morgan', email: 'alex@m.com', bookings: 3, joined: 'Jan 2026' },
  { id: 2, name: 'Sarah Jenkins', email: 'sarah@j.com', bookings: 1, joined: 'Feb 2026' },
  { id: 3, name: 'Michael Chen', email: 'mike@c.com', bookings: 5, joined: 'Oct 2025' },
];

export const AdminPage = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileMenu, setMobileMenu] = useState(false);
  
  // States
  const localBookings = JSON.parse(localStorage.getItem('nestly_bookings') || '[]');
  const [bookings, setBookings] = useState([...initialBookings, ...localBookings]);
  const [hotels, setHotels] = useState(dummyHotels.map(h => ({ 
    ...h, 
    totalRooms: 1, 
    blockedDates: [] 
  })));
  const [selectedHotelId, setSelectedHotelId] = useState(null);
  const selectedHotel = hotels.find(h => h.id === selectedHotelId);

  const [platformEnabled, setPlatformEnabled] = useState(true);
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  // Stats
  const activeBookings = bookings.filter(b => b.status === 'Confirmed').length;
  const totalRevenue = bookings.filter(b => b.status === 'Confirmed').reduce((acc, curr) => acc + parseInt(curr.total.replace(/\D/g, '')), 0);

  // Actions
  const handleCancelBooking = (id) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status: 'Cancelled' } : b));
  };

  const updateHotelPrice = (id, newPrice) => {
    setHotels(prev => prev.map(h => h.id === id ? { ...h, price: newPrice } : h));
  };

  const toggleHotelBlockDate = (hotelId, dateStr) => {
    setHotels(prev => prev.map(h => {
      if (h.id !== hotelId) return h;
      const alreadyBlocked = h.blockedDates.includes(dateStr);
      return {
        ...h,
        blockedDates: alreadyBlocked 
          ? h.blockedDates.filter(d => d !== dateStr) 
          : [...h.blockedDates, dateStr]
      };
    }));
  };

  const navigateTab = (tab) => {
    setActiveTab(tab);
    setMobileMenu(false);
    setSelectedHotelId(null);
  };

  // Nav Links
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'bookings', label: 'Bookings', icon: BookOpen },
    { id: 'hotels', label: 'Hotels', icon: Hotel },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="flex bg-background-secondary min-h-screen text-text-primary">
      
      {/* Mobile Header (Only visible on small screens) */}
      <div className="md:hidden fixed top-0 left-0 right-0 bg-white border-b border-border p-4 flex justify-between items-center z-50">
        <div className="flex items-center gap-2 text-primary font-bold text-lg">
          <Globe size={24} /> nestly <span className="text-text-secondary text-xs">Admin</span>
        </div>
        <button onClick={() => setMobileMenu(!mobileMenu)} className="p-2 bg-background-secondary rounded-lg">
          {mobileMenu ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`fixed md:sticky top-0 left-0 h-screen bg-white border-r border-border w-64 p-5 flex flex-col gap-2 z-40 transition-transform duration-300 md:translate-x-0 ${mobileMenu ? 'translate-x-0 shadow-2xl pt-20 md:pt-5' : '-translate-x-full md:pt-5'}`}>
        <div className="hidden md:flex items-center gap-2 mb-8 text-primary px-3">
          <Globe size={24} strokeWidth={2.5} />
          <span className="font-bold text-xl tracking-tight">nestly <span className="text-text-secondary text-xs font-normal">Admin</span></span>
        </div>

        {navItems.map(item => (
          <button 
            key={item.id}
            onClick={() => navigateTab(item.id)}
            className={`flex items-center gap-3 w-full px-4 py-3 rounded-airbnb text-sm font-semibold transition-all ${activeTab === item.id && !selectedHotelId ? 'bg-primary text-white shadow-sm' : 'text-text-secondary hover:bg-background-secondary hover:text-text-primary'}`}
          >
            <item.icon size={18} /> {item.label}
          </button>
        ))}

        <div className="mt-auto pt-6 border-t border-border mt-10">
          <div className="flex items-center gap-3 px-3">
            <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xs uppercase">AD</div>
            <div>
              <p className="text-sm font-bold">Admin User</p>
              <p className="text-xs text-text-secondary">admin@nestly.com</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 w-full pt-20 md:pt-8 p-4 md:p-8 max-w-6xl mx-auto">
        
        {/* DASHBOARD */}
        {activeTab === 'dashboard' && !selectedHotelId && (
          <div className="animate-fade-in">
            <h1 className="text-2xl font-bold mb-6">Overview</h1>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[
                { label: 'Total Revenue', value: `₹${totalRevenue.toLocaleString()}`, icon: DollarSign, color: 'text-green-600', bg: 'bg-green-100' },
                { label: 'Total Bookings', value: bookings.length, icon: BookOpen, color: 'text-blue-600', bg: 'bg-blue-100' },
                { label: 'Active Bookings', value: activeBookings, icon: CalendarCheck, color: 'text-primary', bg: 'bg-primary/10' },
                { label: 'Available Rooms', value: hotels.length, icon: Home, color: 'text-purple-600', bg: 'bg-purple-100' },
              ].map((stat, i) => (
                <div key={i} className="bg-white p-5 rounded-airbnb-lg border border-border flex items-center justify-between shadow-sm">
                  <div>
                    <p className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1">{stat.label}</p>
                    <p className="text-2xl font-extrabold">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}><stat.icon size={24} /></div>
                </div>
              ))}
            </div>

            <h2 className="text-lg font-bold mb-4">Recent Bookings</h2>
            <div className="bg-white rounded-airbnb-lg border border-border overflow-hidden shadow-sm overflow-x-auto">
              <table className="w-full text-left min-w-[600px]">
                <thead className="bg-background-secondary border-b border-border text-xs uppercase text-text-secondary">
                  <tr>
                    <th className="p-4 font-bold">ID</th>
                    <th className="p-4 font-bold">User</th>
                    <th className="p-4 font-bold">Hotel</th>
                    <th className="p-4 font-bold">Dates</th>
                    <th className="p-4 font-bold">Status</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {bookings.slice(0, 5).map(b => (
                    <tr key={b.id} className="border-b border-border last:border-0 hover:bg-background-secondary transition-colors">
                      <td className="p-4 font-medium">{b.id}</td>
                      <td className="p-4">{b.user}</td>
                      <td className="p-4">{b.hotelName}</td>
                      <td className="p-4 text-text-secondary">{b.dates}</td>
                      <td className="p-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${b.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          {b.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* BOOKINGS */}
        {activeTab === 'bookings' && !selectedHotelId && (
          <div className="animate-fade-in">
            <h1 className="text-2xl font-bold mb-6">All Bookings</h1>
            <div className="bg-white rounded-airbnb-lg border border-border shadow-sm overflow-x-auto">
              <table className="w-full text-left min-w-[800px]">
                <thead className="bg-background-secondary border-b border-border text-xs uppercase text-text-secondary">
                  <tr>
                    <th className="p-4 font-bold">Booking ID</th>
                    <th className="p-4 font-bold">Guest Name</th>
                    <th className="p-4 font-bold">Property</th>
                    <th className="p-4 font-bold">Dates</th>
                    <th className="p-4 font-bold">Guests & Meals</th>
                    <th className="p-4 font-bold">Total</th>
                    <th className="p-4 font-bold">Status</th>
                    <th className="p-4 font-bold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {bookings.map(b => (
                    <tr key={b.id} className="border-b border-border last:border-0 hover:bg-background-secondary">
                      <td className="p-4 font-bold">{b.id}</td>
                      <td className="p-4 font-medium">{b.user}</td>
                      <td className="p-4">{b.hotelName}</td>
                      <td className="p-4 text-text-secondary">{b.dates}</td>
                      <td className="p-4">
                        <div>{b.guests} Guests</div>
                        {b.meals && b.meals.length > 0 && <div className="text-[10px] text-primary font-bold tracking-wider uppercase mt-0.5">{b.meals.join(', ')}</div>}
                      </td>
                      <td className="p-4 font-medium">{b.total}</td>
                      <td className="p-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${b.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          {b.status}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        {b.status === 'Confirmed' ? (
                          <button onClick={() => handleCancelBooking(b.id)} className="text-xs text-red-500 font-bold hover:underline px-2 py-1">Cancel</button>
                        ) : (
                          <span className="text-xs text-text-secondary px-2">Cancelled</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* HOTELS */}
        {activeTab === 'hotels' && !selectedHotelId && (
          <div className="animate-fade-in">
            <h1 className="text-2xl font-bold mb-6">Manage Properties</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {hotels.map(hotel => (
                <div key={hotel.id} className="bg-white border border-border rounded-airbnb-lg p-4 shadow-sm flex flex-col sm:flex-row gap-4 hover:shadow-md transition-all">
                  <img src={hotel.image} className="w-full sm:w-32 h-32 object-cover rounded-lg" alt={hotel.name} />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-lg leading-tight">{hotel.name}</h3>
                      <p className="text-sm text-text-secondary">{hotel.location}</p>
                      <p className="text-sm font-semibold mt-2">₹{hotel.price} <span className="text-xs font-normal text-text-secondary">/ night</span></p>
                    </div>
                    <div className="mt-4 sm:mt-0 flex justify-between items-center">
                      <p className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-md">1 Room Available</p>
                      <Button onClick={() => setSelectedHotelId(hotel.id)} className="px-4 py-2 text-xs">Manage Availability</Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* HOTEL DETAIL (SUB-VIEW) */}
        {selectedHotel && (
          <div className="animate-fade-in">
            <button onClick={() => setSelectedHotelId(null)} className="flex items-center gap-1 text-sm font-semibold text-text-secondary hover:text-primary mb-6 transition-all">
              <ArrowLeft size={16} /> Back to Hotels
            </button>
            
            <div className="bg-white border border-border rounded-airbnb-lg p-6 shadow-sm mb-6 flex flex-col md:flex-row gap-6 items-start">
              <img src={selectedHotel.image} className="w-full md:w-48 h-32 object-cover rounded-lg" alt="" />
              <div className="flex-1 w-full">
                <h2 className="text-2xl font-bold mb-1">{selectedHotel.name}</h2>
                <p className="text-sm text-text-secondary mb-4">{selectedHotel.location}</p>
                
                <div className="max-w-xs">
                  <label className="text-xs font-bold uppercase text-text-secondary block mb-1">Base Price (₹ per night)</label>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      value={selectedHotel.price} 
                      onChange={(e) => updateHotelPrice(selectedHotel.id, e.target.value)}
                      className="border border-border rounded-lg px-3 py-2 w-full text-sm font-semibold focus:outline-none focus:border-primary" 
                    />
                    <Button onClick={(e) => { const orig = e.target.innerText; e.target.innerText = 'Saving...'; setTimeout(() => e.target.innerText = 'Saved', 800); setTimeout(() => e.target.innerText = orig, 2500); }} className="px-4 cursor-pointer">Save</Button>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-border rounded-airbnb-lg p-6 shadow-sm">
              <h3 className="text-lg font-bold mb-1">Availability Calendar</h3>
              <p className="text-xs text-text-secondary mb-6">Click on any date to manually block or unblock it for this property.</p>

              <div className="max-w-md mx-auto">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-bold">April 2026</h4>
                </div>
                <div className="grid grid-cols-7 text-center text-xs font-bold text-text-secondary mb-2 uppercase tracking-wide">
                  {['Su','Mo','Tu','We','Th','Fr','Sa'].map(d => <div key={d}>{d}</div>)}
                </div>
                <div className="grid grid-cols-7 gap-1 text-center text-sm font-medium">
                  {Array(3).fill(null).map((_, i) => <div key={`empty-${i}`} />)}
                  {Array(30).fill(null).map((_, i) => {
                    const day = i + 1;
                    const dateStr = `2026-04-${day.toString().padStart(2, '0')}`;
                    const isPast = day < 5; // Simulating today is Apr 5
                    const isBlocked = selectedHotel.blockedDates.includes(dateStr);
                    
                    return (
                      <button 
                        key={day}
                        disabled={isPast}
                        onClick={() => toggleHotelBlockDate(selectedHotel.id, dateStr)}
                        className={`aspect-square flex items-center justify-center text-sm rounded-lg transition-all border
                          ${isPast ? 'bg-background-secondary text-border line-through cursor-not-allowed border-transparent' 
                          : isBlocked 
                            ? 'bg-red-50 text-red-600 border-red-200 font-bold hover:bg-red-100' 
                            : 'bg-white text-text-primary border-border hover:border-primary hover:text-primary'}
                        `}
                      >
                        {day}
                      </button>
                    )
                  })}
                </div>
                <div className="flex gap-4 mt-6 text-xs text-text-secondary justify-center">
                  <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-white border border-border"></div> Available</div>
                  <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-red-50 border border-red-200"></div> Blocked</div>
                  <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-background-secondary border border-transparent"></div> Past</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* USERS */}
        {activeTab === 'users' && !selectedHotelId && (
          <div className="animate-fade-in">
            <h1 className="text-2xl font-bold mb-6">Customer Base</h1>
            <div className="bg-white rounded-airbnb-lg border border-border overflow-hidden shadow-sm overflow-x-auto">
              <table className="w-full text-left min-w-[600px]">
                <thead className="bg-background-secondary border-b border-border text-xs uppercase text-text-secondary">
                  <tr>
                    <th className="p-4 font-bold">User Name</th>
                    <th className="p-4 font-bold">Email</th>
                    <th className="p-4 font-bold">Total Bookings</th>
                    <th className="p-4 font-bold">Joined</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {initialUsers.map(u => (
                    <tr key={u.id} className="border-b border-border last:border-0 hover:bg-background-secondary">
                      <td className="p-4 font-bold flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">{u.name.charAt(0)}</div>
                        {u.name}
                      </td>
                      <td className="p-4 text-text-secondary">{u.email}</td>
                      <td className="p-4"><span className="bg-background-secondary px-3 py-1 rounded-lg font-bold">{u.bookings}</span></td>
                      <td className="p-4 text-text-secondary">{u.joined}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* SETTINGS */}
        {activeTab === 'settings' && !selectedHotelId && (
          <div className="animate-fade-in max-w-2xl">
            <h1 className="text-2xl font-bold mb-6">Platform Settings</h1>
            
            <div className="bg-white rounded-airbnb-lg border border-border shadow-sm overflow-hidden mb-6">
              <div className="p-5 border-b border-border flex justify-between items-center hover:bg-background-secondary transition-colors">
                <div>
                  <h3 className="font-bold text-text-primary">Platform Bookings</h3>
                  <p className="text-xs text-text-secondary mt-0.5">Enable or disable new reservations completely.</p>
                </div>
                <button 
                  onClick={() => setPlatformEnabled(!platformEnabled)}
                  className={`w-12 h-6 rounded-full transition-colors relative ${platformEnabled ? 'bg-primary' : 'bg-gray-300'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${platformEnabled ? 'left-7' : 'left-1'}`}></div>
                </button>
              </div>

              <div className="p-5 flex justify-between items-center hover:bg-background-secondary transition-colors">
                <div>
                  <h3 className="font-bold text-text-primary">Maintenance Mode</h3>
                  <p className="text-xs text-text-secondary mt-0.5">Block all user access to the frontend.</p>
                </div>
                <button 
                  onClick={() => setMaintenanceMode(!maintenanceMode)}
                  className={`w-12 h-6 rounded-full transition-colors relative ${maintenanceMode ? 'bg-primary' : 'bg-gray-300'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${maintenanceMode ? 'left-7' : 'left-1'}`}></div>
                </button>
              </div>
            </div>

            <div className="bg-white rounded-airbnb-lg border border-border p-6 shadow-sm">
               <h3 className="font-bold text-text-primary mb-4">Default Pricing Bulk Update</h3>
               <p className="text-xs text-text-secondary mb-4">Set a system-wide multiplier for all hotel base prices (e.g. holiday surge).</p>
               <div className="flex gap-2 max-w-sm">
                  <select className="border border-border rounded-lg px-3 py-2 w-full text-sm outline-none focus:border-primary">
                    <option>Normal (1.0x)</option>
                    <option>Weekend Surge (1.2x)</option>
                    <option>Holiday Peak (1.5x)</option>
                  </select>
                  <Button onClick={(e) => { const orig = e.target.innerText; e.target.innerText = 'Applying...'; setTimeout(() => e.target.innerText = 'Applied', 800); setTimeout(() => e.target.innerText = orig, 2500); }} className="px-6 whitespace-nowrap cursor-pointer">Apply</Button>
               </div>
            </div>

          </div>
        )}

      </main>
    </div>
  );
};
