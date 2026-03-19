import React from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/layout/Navbar';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

export const SignupPage = () => {
  return (
    <div className="bg-background-secondary min-h-screen">
      <Navbar />
      <div className="flex items-center justify-center py-12 px-4">
        <div className="bg-white border border-border rounded-airbnb-lg p-8 max-w-sm w-full shadow-airbnb">
          <h1 className="text-2xl font-bold text-text-primary mb-1">Create account</h1>
          <p className="text-xs text-text-secondary mb-6 font-light">Join nestly and start exploring</p>

          <form className="flex flex-col gap-3" onSubmit={(e) => { 
            e.preventDefault(); 
            const email = e.target[1].value;
            localStorage.setItem('nestly_user', JSON.stringify({ email: email || 'user@nestly.com', name: 'Guest User' }));
            window.location.href = '/dashboard'; 
          }}>
            <Input label="Full Name" type="text" placeholder="John Doe" required />
            <Input label="Email" type="email" placeholder="name@example.com" required />
            <Input label="Phone" type="tel" placeholder="+91 9876543210" required />
            <Input label="Password" type="password" placeholder="••••••••" required />
            
            <Button className="w-full mt-2 py-3 text-sm font-semibold" type="submit">Sign up</Button>
          </form>

          <div className="relative flex py-4 items-center">
            <div className="flex-grow border-t border-border"></div>
            <span className="flex-shrink mx-3 text-xs text-text-secondary font-light">or</span>
            <div className="flex-grow border-t border-border"></div>
          </div>

          <p className="text-center text-sm text-text-primary font-light">
            Already have an account? <Link to="/login" className="underline font-semibold">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};
