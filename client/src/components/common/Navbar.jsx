import React from 'react';
import { Bell, User, Cpu } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="h-16 border-b border-white/10 glass px-6 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <Cpu className="w-8 h-8 text-cyan-400" />
        <h1 className="text-xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
          GRADEGENIE AI
        </h1>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
          AI Active
        </div>
        
        <button className="text-slate-400 hover:text-white transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-rose-500"></span>
        </button>
        
        <button className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center text-white">
          <User className="w-4 h-4" />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
