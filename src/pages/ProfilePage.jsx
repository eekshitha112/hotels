import React, { useState } from 'react';
import { Navbar } from '../components/layout/Navbar';
import { BottomNav } from '../components/layout/BottomNav';
import { User, Calendar, Settings, Home } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

export const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState('bookings');
  const [bookings, setBookings] = useState([]);
  const [user, setUser] = useState({ name: 'Guest User', email: 'guest@nestly.com' });

  React.useEffect(() => {
    const savedBookings = JSON.parse(localStorage.getItem('nestly_bookings') || '[]');
    setBookings(savedBookings);
    
    const savedUser = JSON.parse(localStorage.getItem('nestly_user') || 'null');
    if (savedUser) setUser({ name: savedUser.name || 'Guest User', email: savedUser.email });
  }, []);

  const statusColors = {
    Confirmed: 'bg-green-50 text-green-700 border-green-200',
    Completed: 'bg-gray-50 text-gray-700 border-gray-200',
    Cancelled: 'bg-red-50 text-red-700 border-red-200',
  };

  return (
    <div className="bg-background-secondary min-h-screen pb-24 md:pb-0">
      <Navbar />

      <main className="px-4 md:px-16 py-8 max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold text-text-primary mb-6">Profile</h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Sidebar Navigation */}
          <div className="md:col-span-1 bg-white border border-border rounded-airbnb-lg p-4 h-fit flex flex-col gap-1">
            <button 
              onClick={() => setActiveTab('bookings')}
              className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab === 'bookings' ? 'bg-primary text-white' : 'text-text-primary hover:bg-background-secondary'}`}
            >
              <Calendar size={18} /> Bookings
            </button>
            <button 
              onClick={() => setActiveTab('account')}
              className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab === 'account' ? 'bg-primary text-white' : 'text-text-primary hover:bg-background-secondary'}`}
            >
              <User size={18} /> Account
            </button>
          </div>

          {/* Tab Content */}
          <div className="md:col-span-3">
            {activeTab === 'bookings' && (
              <div className="bg-white border border-border rounded-airbnb-lg p-6 shadow-sm">
                <h2 className="text-lg font-semibold mb-4">Your Bookings</h2>
                <div className="flex flex-col gap-4">
                  {bookings.length === 0 ? (
                    <p className="text-sm text-text-secondary font-light">No bookings found.</p>
                  ) : bookings.map(booking => (
                    <div key={booking.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center border border-border p-4 rounded-xl hover:shadow-md transition-all gap-4">
                      <div className="flex items-center gap-4">
                        <div className="bg-background-secondary p-3 rounded-xl text-primary">
                          <Home size={24} />
                        </div>
                        <div>
                          <p className="font-semibold text-text-primary text-sm">{booking.hotelName || booking.hotel}</p>
                          <p className="text-xs text-text-secondary mt-0.5">{booking.dates || booking.date}</p>
                          <p className="text-xs font-semibold text-text-primary mt-1">{booking.total}</p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-3 text-right">
                        <span className={`text-xs px-2.5 py-1 rounded-full border w-fit ${statusColors[booking.status] || 'bg-gray-50 text-gray-700 border-gray-200'}`}>
                          {booking.status}
                        </span>
                        {booking.status !== 'Cancelled' && (
                          <div className="flex gap-2">
                             <button onClick={() => { window.location.href = `/hotel/${booking.hotelId || 1}` }} className="text-[10px] font-bold uppercase tracking-wider text-text-primary border border-border px-3 py-1.5 rounded-lg hover:bg-background-secondary transition-all cursor-pointer">View</button>
                             <button onClick={() => {
                               const updated = bookings.map(b => b.id === booking.id ? { ...b, status: 'Cancelled' } : b);
                               setBookings(updated);
                               localStorage.setItem('nestly_bookings', JSON.stringify(updated));
                             }} className="text-[10px] font-bold uppercase tracking-wider text-red-500 border border-red-100 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg transition-all cursor-pointer">Cancel</button>
                          </div>
                        )}
                        {booking.status === 'Cancelled' && (
                          <div className="flex gap-2">
                             <button onClick={() => { window.location.href = `/hotel/${booking.hotelId || 1}` }} className="text-[10px] font-bold uppercase tracking-wider text-text-primary border border-border px-3 py-1.5 rounded-lg hover:bg-background-secondary transition-all cursor-pointer">View</button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'account' && (
              <div className="bg-white border border-border rounded-airbnb-lg p-6 shadow-sm">
                <h2 className="text-lg font-semibold mb-4">Account Settings</h2>
                <form className="flex flex-col gap-4 max-w-md" onSubmit={(e) => { e.preventDefault(); const btn = e.target.querySelector('button'); const pt = btn.innerText; btn.innerText = 'Saving...'; setTimeout(() => btn.innerText = 'Saved!', 800); setTimeout(() => btn.innerText = pt, 2500); }}>
                  <Input label="Full Name" defaultValue={user.name} />
                  <Input label="Email address" defaultValue={user.email} type="email" />
                  <Input label="Phone Number" defaultValue="+91 9876543210" type="tel" />
                  <Button type="submit" className="w-fit px-6 mt-2 text-sm cursor-pointer">Save Changes</Button>
                </form>
              </div>
            )}
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
};
