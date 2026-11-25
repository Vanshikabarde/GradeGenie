import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Building, Users, User, Loader2 } from 'lucide-react';

const ReportTypeCard = ({ icon: Icon, title, description, active, onClick }) => (
  <div 
    onClick={onClick}
    className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 border ${
      active 
        ? 'bg-cyan-500/10 border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.2)]' 
        : 'glass-card hover:bg-white/5 border-transparent hover:border-slate-600'
    }`}
  >
    <Icon className={`w-10 h-10 mb-4 ${active ? 'text-cyan-400' : 'text-slate-400'}`} />
    <h3 className={`text-xl font-bold mb-2 ${active ? 'text-white' : 'text-slate-300'}`}>{title}</h3>
    <p className="text-slate-500 text-sm">{description}</p>
  </div>
);

const Reports = () => {
  const [selectedType, setSelectedType] = useState('Institution');
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleGenerate = () => {
    setIsGenerating(true);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsGenerating(false), 500);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15);
      });
    }, 300);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-white mb-3">Generate Intelligence Reports</h1>
        <p className="text-slate-400 text-lg">
          Export enterprise-grade academic analysis, predictive outcomes, and AI recommendations.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <ReportTypeCard 
          icon={Building} 
          title="Institution Report" 
          description="Executive summary of overall health, predictions, and cross-department trends."
          active={selectedType === 'Institution'}
          onClick={() => setSelectedType('Institution')}
        />
        <ReportTypeCard 
          icon={Users} 
          title="Class Report" 
          description="Detailed breakdown of a specific cohort, including risk heatmaps and collective trends."
          active={selectedType === 'Class'}
          onClick={() => setSelectedType('Class')}
        />
        <ReportTypeCard 
          icon={User} 
          title="Student Report" 
          description="Deep-dive into an individual profile with personalized AI intervention plans."
          active={selectedType === 'Student'}
          onClick={() => setSelectedType('Student')}
        />
      </div>

      <div className="glass-card p-8 text-center max-w-2xl mx-auto flex flex-col items-center">
        <FileText className="w-16 h-16 text-slate-600 mb-6" />
        <h2 className="text-2xl font-bold text-white mb-2">Ready to compile {selectedType} Report</h2>
        <p className="text-slate-400 mb-8 max-w-md">
          The AI will synthesize charts, predictions, and risk analysis into a beautiful, downloadable PDF.
        </p>

        {isGenerating ? (
          <div className="w-full">
            <div className="flex items-center justify-between text-sm mb-2 text-cyan-400 font-medium">
              <span className="flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                Synthesizing AI Academic Report...
              </span>
              <span>{Math.min(progress, 100)}%</span>
            </div>
            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-300"
                style={{ width: `${Math.min(progress, 100)}%` }}
              ></div>
            </div>
          </div>
        ) : (
          <button 
            onClick={handleGenerate}
            className="px-8 py-4 rounded-full bg-white text-slate-900 font-bold flex items-center gap-2 hover:bg-slate-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.3)]"
          >
            <Download className="w-5 h-5" />
            Generate PDF Report
          </button>
        )}
      </div>
    </div>
  );
};

export default Reports;
