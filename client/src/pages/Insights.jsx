import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Layers, Search, BarChart2 } from 'lucide-react';

const InsightCard = ({ type, title, description, isCritical }) => (
  <motion.div 
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    className={`p-6 rounded-2xl border ${
      isCritical 
        ? 'bg-rose-500/10 border-rose-500/30 shadow-[0_0_20px_rgba(244,63,94,0.15)]' 
        : 'glass-card'
    }`}
  >
    <div className="flex items-center gap-3 mb-4">
      {isCritical ? (
        <div className="p-2 bg-rose-500/20 rounded-lg">
          <Lightbulb className="w-5 h-5 text-rose-400" />
        </div>
      ) : (
        <div className="p-2 bg-blue-500/20 rounded-lg">
          <Search className="w-5 h-5 text-cyan-400" />
        </div>
      )}
      <div>
        <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">{type}</span>
        <h4 className={`text-lg font-bold ${isCritical ? 'text-rose-100' : 'text-white'}`}>{title}</h4>
      </div>
    </div>
    <p className={`text-sm ${isCritical ? 'text-rose-200/80' : 'text-slate-300'} leading-relaxed`}>
      {description}
    </p>
  </motion.div>
);

const Insights = () => {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <header className="mb-10 text-center">
        <div className="inline-flex items-center justify-center p-3 bg-cyan-500/10 rounded-full mb-4 neon-glow border border-cyan-500/20">
          <Lightbulb className="w-8 h-8 text-cyan-400" />
        </div>
        <h1 className="text-4xl font-bold text-white mb-3">AI Intelligence Center</h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          Deep learning models actively scanning your institutional data to uncover hidden correlations, behavioral patterns, and critical risks.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <InsightCard 
          type="Correlation Found"
          title="Morning Lecture Impact"
          description="Students attending morning lectures (8AM - 10AM) consistently perform 16% better in analytical subjects compared to afternoon cohorts."
          isCritical={false}
        />
        <InsightCard 
          type="Critical Alert"
          title="Academic Instability"
          description="Mathematics performance dropped sharply by 22% immediately following a widespread attendance decline in Semester 2 Week 4."
          isCritical={true}
        />
        <InsightCard 
          type="Behavioral Pattern"
          title="Assignment Completion"
          description="Timely assignment submission strongly correlates with a 92% pass probability, regardless of internal assessment scores."
          isCritical={false}
        />
        <InsightCard 
          type="Risk Cluster"
          title="Department Vulnerability"
          description="The Mechanical Engineering department shows a concentrated cluster of 45 students demonstrating simultaneous decline across core subjects."
          isCritical={true}
        />
        <InsightCard 
          type="Subject Difficulty"
          title="Advanced Physics Anomalies"
          description="AI detects that the difficulty index for Advanced Physics has increased. 60% of top-quartile students are underperforming their usual baselines."
          isCritical={false}
        />
        <InsightCard 
          type="Institutional Health"
          title="Overall Stability"
          description="Despite localized risks, the overall institutional pass rate is projected to remain stable, buoyed by strong performance in humanities and electives."
          isCritical={false}
        />
      </div>

      {/* Interactive Discovery Section */}
      <div className="glass-card mt-12 p-8">
        <div className="flex items-center gap-4 mb-8">
          <BarChart2 className="w-8 h-8 text-cyan-400" />
          <h3 className="text-2xl font-bold text-white">Generate Custom Insight</h3>
        </div>
        <div className="flex flex-col md:flex-row gap-4">
          <select className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-slate-300 focus:outline-none focus:border-cyan-500">
            <option>Select Variable A (e.g. Attendance)</option>
            <option>Attendance</option>
            <option>Assignment Scores</option>
          </select>
          <div className="flex items-center justify-center px-4 text-slate-500">VS</div>
          <select className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-slate-300 focus:outline-none focus:border-cyan-500">
            <option>Select Variable B (e.g. Final Marks)</option>
            <option>Final Marks</option>
            <option>Drop-out Risk</option>
          </select>
          <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold rounded-xl hover:opacity-90 transition-opacity">
            Analyze Relation
          </button>
        </div>
      </div>
    </div>
  );
};

export default Insights;
