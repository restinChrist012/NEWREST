import React from 'react';
import { Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black/10 backdrop-blur-md border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0">
          <div className="flex items-center space-x-2">
            <Heart className="w-6 h-6 text-white fill-white/10" />
            <span className="text-lg font-serif text-white font-semibold">주님 안에 쉼터</span>
          </div>
          
          <div className="flex flex-col items-center md:items-end space-y-2">
            <p className="text-white text-sm">
              © 2026 주님 안에 쉼터. All rights reserved.
            </p>
            <p className="text-white/80 text-xs">
              "수고하고 무거운 짐 진 자들아 다 내게로 오라 내가 너희를 쉬게 하리라" (마태복음 11:28)
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
