import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Heart, User, LogOut, ShieldCheck } from 'lucide-react';
import { useAuth } from '../AuthProvider';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';
import { cn } from '../lib/utils';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, isAdmin } = useAuth();
  const location = useLocation();

  const navItems = [
    { name: '홈', path: '/' },
    { name: '쉼터 소개', path: '/intro' },
    { name: '기도 요청', path: '/prayer-request' },
    { name: '기도 예약', path: '/prayer-reservation' },
    { name: '말씀과 위로', path: '/word-comfort' },
    { name: '간증', path: '/testimony' },
  ];

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <nav className="bg-black/10 backdrop-blur-xl sticky top-0 z-50 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center space-x-2">
            <Heart className="w-8 h-8 text-white fill-white/10" />
            <span className="text-xl font-serif text-white font-semibold drop-shadow-sm">주님 안에 쉼터</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-white drop-shadow-md",
                  location.pathname === item.path ? "text-white border-b-2 border-white pb-1" : "text-white"
                )}
              >
                {item.name}
              </Link>
            ))}
            
            {isAdmin && (
              <Link to="/admin" className="text-white hover:text-white flex items-center gap-1 drop-shadow-md">
                <ShieldCheck className="w-4 h-4" />
                <span className="text-sm">관리자</span>
              </Link>
            )}

            {user ? (
              <div className="flex items-center space-x-4 ml-4">
                <button
                  onClick={handleLogout}
                  className="text-sm text-white hover:text-white flex items-center gap-1 drop-shadow-md"
                >
                  <LogOut className="w-4 h-4" />
                  로그아웃
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="px-6 py-2 bg-white text-stone-900 rounded-full text-sm font-medium hover:bg-stone-100 transition-colors shadow-lg"
              >
                로그인
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white/80 hover:text-white p-2"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-stone-900/95 backdrop-blur-2xl border-b border-white/10 animate-in slide-in-from-top duration-300">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "block px-3 py-2 rounded-md text-base font-medium",
                  location.pathname === item.path ? "bg-white/20 text-white" : "text-white hover:bg-white/10 hover:text-white"
                )}
              >
                {item.name}
              </Link>
            ))}
            {isAdmin && (
              <Link
                to="/admin"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-white/10 hover:text-white"
              >
                관리자 대시보드
              </Link>
            )}
            {user ? (
              <button
                onClick={() => {
                  handleLogout();
                  setIsOpen(false);
                }}
                className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-white/10 hover:text-white"
              >
                로그아웃
              </button>
            ) : (
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium bg-white text-stone-900 text-center mt-4"
              >
                로그인
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
