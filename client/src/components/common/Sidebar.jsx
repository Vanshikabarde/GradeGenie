import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, TrendingUp, MessageSquare, FileText, UploadCloud } from 'lucide-react';

const Sidebar = () => {
  const links = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Command Center' },
    { to: '/students', icon: Users, label: 'Intelligence Profiles' },
    { to: '/upload', icon: UploadCloud, label: 'Data Ingestion' },
    { to: '/predictions', icon: TrendingUp, label: 'Prediction Engine' },
    { to: '/chatbot', icon: MessageSquare, label: 'AI Assistant' },
    { to: '/reports', icon: FileText, label: 'Intelligence Reports' },
  ];

  return (
    <aside className="w-64 h-[calc(100vh-4rem)] border-r border-white/10 glass flex flex-col pt-6 pb-4 sticky top-16">
      <div className="px-4 mb-4 text-xs font-semibold text-slate-500 uppercase tracking-widest">
        AI Control Panel
      </div>
      
      <nav className="flex-1 flex flex-col gap-1 px-3">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`
            }
          >
            <link.icon className="w-5 h-5" />
            <span className="font-medium text-sm">{link.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="px-4 mt-auto">
        <div className="p-4 rounded-xl bg-gradient-to-b from-blue-900/40 to-slate-900/80 border border-blue-500/20">
          <div className="text-sm font-medium text-white mb-1">System Status</div>
          <div className="text-xs text-slate-400">Models optimized</div>
          <div className="mt-3 h-1.5 w-full bg-slate-700 rounded-full overflow-hidden">
            <div className="h-full bg-cyan-400 w-full animate-pulse"></div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
