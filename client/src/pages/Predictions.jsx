import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, AlertTriangle, Crosshair, Brain } from 'lucide-react';

const PredictionCard = ({ title, current, predicted, confidence, risk }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    className="glass-card p-6 flex flex-col relative overflow-hidden"
  >
    <div className="flex justify-between items-start mb-6">
      <h3 className="text-lg font-semibold text-slate-200">{title}</h3>
      <div className={`px-3 py-1 rounded-full text-xs font-bold ${
        risk === 'High' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' :
        risk === 'Moderate' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
        'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
      }`}>
        {risk} Risk
      </div>
    </div>

    <div className="flex items-center justify-between mb-8 relative">
      <div className="flex flex-col">
        <span className="text-sm text-slate-500 mb-1">Current</span>
        <span className="text-3xl font-bold text-white">{current}%</span>
      </div>
      
      {/* Animated Arrow Connector */}
      <div className="flex-1 flex items-center justify-center relative px-4">
        <div className="h-[2px] w-full bg-slate-700 relative overflow-hidden">
          <div className="absolute top-0 left-0 h-full w-1/2 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-[slide_2s_ease-in-out_infinite]"></div>
        </div>
        <TrendingUp className="w-5 h-5 text-cyan-400 absolute bg-slate-900 p-1 rounded-full" />
      </div>

      <div className="flex flex-col text-right">
        <span className="text-sm text-slate-500 mb-1">Predicted</span>
        <span className="text-3xl font-bold text-cyan-400 neon-glow-text">{predicted}%</span>
      </div>
    </div>

    <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <Brain className="w-4 h-4 text-purple-400" />
        <span className="text-sm text-slate-400">AI Confidence</span>
      </div>
      <span className="text-sm font-semibold text-purple-300">{confidence}%</span>
    </div>
  </motion.div>
);

const Predictions = () => {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Crosshair className="w-8 h-8 text-cyan-400" />
            Academic Outcome Prediction Engine
          </h1>
          <p className="text-slate-400 mt-2">Forecasting future performance using predictive intelligence.</p>
        </div>
        <div className="flex items-center gap-3 bg-slate-800/50 p-3 rounded-2xl border border-slate-700">
          <div className="relative w-12 h-12 rounded-full border-4 border-cyan-500/30 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.5)]">
            <div className="absolute inset-0 rounded-full border-4 border-cyan-400 border-t-transparent animate-spin"></div>
            <span className="text-xs font-bold text-cyan-400">AI</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-slate-400 uppercase tracking-wider">Engine Status</span>
            <span className="text-sm font-semibold text-cyan-400 animate-pulse">Running Scenarios</span>
          </div>
        </div>
      </header>

      {/* Trajectory Graph Placeholder */}
      <div className="glass-card p-8 min-h-[400px] flex flex-col relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-cyan-500/10 blur-[80px] rounded-full pointer-events-none"></div>
        
        <h3 className="text-xl font-bold text-white mb-6 relative z-10">Institutional Prediction Curve</h3>
        <div className="flex-1 border border-slate-700/50 rounded-xl bg-slate-900/50 flex flex-col items-center justify-center text-slate-500 relative z-10">
          <TrendingUp className="w-16 h-16 mb-4 opacity-20" />
          <p>Future Performance Trajectory Rendering...</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <PredictionCard title="Overall Cohort Average" current={76} predicted={82} confidence={94} risk="Low" />
        <PredictionCard title="Computer Science Dept." current={68} predicted={61} confidence={88} risk="High" />
        <PredictionCard title="Mathematics Dept." current={72} predicted={70} confidence={91} risk="Moderate" />
      </div>

      {/* Live AI Alert */}
      <div className="p-4 rounded-xl bg-gradient-to-r from-rose-500/10 to-transparent border-l-4 border-rose-500 flex items-start gap-4">
        <AlertTriangle className="w-6 h-6 text-rose-500 shrink-0 mt-1" />
        <div>
          <h4 className="text-rose-400 font-semibold mb-1">Critical Trajectory Alert</h4>
          <p className="text-slate-300 text-sm">
            The Prediction Engine detects a high probability (88%) of cascading failure in Semester 4 Mathematics for students with less than 65% attendance. Early intervention recommended immediately.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Predictions;
