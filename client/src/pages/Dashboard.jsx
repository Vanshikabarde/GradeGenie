import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, TrendingUp, Users, Activity } from 'lucide-react';

// Placeholder KPI Card Component
const KPICard = ({ title, value, subtext, icon: Icon, trend }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="glass-card p-6 flex flex-col relative overflow-hidden group"
  >
    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
      <Icon className="w-24 h-24" />
    </div>
    <div className="flex items-center gap-3 mb-4">
      <div className="p-2 bg-blue-500/20 rounded-lg border border-blue-500/30">
        <Icon className="w-5 h-5 text-blue-400" />
      </div>
      <h3 className="text-slate-400 font-medium">{title}</h3>
    </div>
    <div className="text-4xl font-bold text-white mb-2">{value}</div>
    <div className={`text-sm ${trend === 'up' ? 'text-emerald-400' : trend === 'down' ? 'text-rose-400' : 'text-slate-400'}`}>
      {subtext}
    </div>
  </motion.div>
);

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-white">AI Command Center</h1>
        <p className="text-slate-400 mt-1">Real-time institutional intelligence and risk monitoring</p>
      </header>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard 
          title="Academic Health" 
          value="87%" 
          subtext="↑ 14% improvement from last semester" 
          icon={Activity} 
          trend="up" 
        />
        <KPICard 
          title="High Risk Students" 
          value="18" 
          subtext="Immediate Intervention Required" 
          icon={ShieldAlert} 
          trend="down" 
        />
        <KPICard 
          title="Attendance Stability" 
          value="92%" 
          subtext="Stable Across Departments" 
          icon={Users} 
          trend="neutral" 
        />
        <KPICard 
          title="AI Confidence Score" 
          value="94%" 
          subtext="Prediction Engine Accuracy" 
          icon={TrendingUp} 
          trend="up" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart Area */}
        <div className="lg:col-span-2 glass-card p-6 min-h-[400px]">
          <h3 className="text-lg font-semibold text-white mb-4">Performance Matrix</h3>
          <div className="w-full h-full flex items-center justify-center text-slate-500 border border-dashed border-slate-700 rounded-lg">
            [Interactive Chart Placeholder]
          </div>
        </div>

        {/* AI Insights Sidebar */}
        <div className="glass-card p-6 flex flex-col gap-4">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            Live AI Insights
          </h3>
          
          <div className="p-4 rounded-lg bg-rose-500/10 border border-rose-500/20">
            <div className="text-rose-400 text-sm font-semibold mb-1 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4" />
              Hidden Risk Detected
            </div>
            <p className="text-sm text-slate-300">
              Students with attendance below 65% show 48% lower predicted outcomes.
            </p>
          </div>

          <div className="p-4 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
            <div className="text-cyan-400 text-sm font-semibold mb-1 flex items-center gap-2">
              <Activity className="w-4 h-4" />
              Behavioral Pattern
            </div>
            <p className="text-sm text-slate-300">
              Assignment completion strongly correlates with mathematics improvement.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
