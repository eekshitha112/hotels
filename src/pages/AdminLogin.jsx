import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Globe, LockKeyhole, Mail } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const AdminLogin = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    if (username === 'admin' && password === 'admin123') {
      navigate('/admin');
    } else {
      setError('Invalid username or password');
    }
  };

  return (
    <div className="min-h-screen bg-background-secondary flex flex-col items-center justify-center p-4">
      {/* Centered Brand element */}
      <div className="flex items-center gap-2 mb-8 text-primary">
        <Globe size={32} strokeWidth={2.5} />
        <span className="font-bold text-3xl tracking-tight text-text-primary">
          nestly <span className="text-text-secondary text-sm font-normal">Admin</span>
        </span>
      </div>

      {/* Login Card */}
      <div className="bg-white rounded-airbnb-lg shadow-airbnb p-8 w-full max-w-sm border border-border">
        <h1 className="text-2xl font-bold text-text-primary mb-6 text-center">Admin Login</h1>

        {error && (
          <div className="bg-red-50 text-red-600 border border-red-200 p-3 rounded-lg text-sm font-medium mb-4 text-center animate-fade-in">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div className="relative">
            <label className="text-xs font-bold uppercase text-text-secondary block mb-1">Username</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
              <input
                type="text"
                autoFocus
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-background-secondary border border-border rounded-xl py-3 pl-10 pr-4 text-sm font-medium focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                placeholder="Enter username"
              />
            </div>
          </div>

          <div className="relative">
            <label className="text-xs font-bold uppercase text-text-secondary block mb-1">Password</label>
            <div className="relative">
              <LockKeyhole className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-background-secondary border border-border rounded-xl py-3 pl-10 pr-4 text-sm font-medium focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                placeholder="••••••••"
              />
            </div>
          </div>

          <Button type="submit" className="w-full mt-2 py-3 rounded-xl font-bold shadow-sm hover:shadow-md hover:scale-[1.02] transition-all">
            Login to Workspace
          </Button>
        </form>
      </div>

      <p className="mt-8 text-xs text-text-secondary font-medium">Secured Internal Access Only</p>
    </div>
  );
};
