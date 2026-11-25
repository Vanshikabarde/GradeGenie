import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, File, CheckCircle } from 'lucide-react';
import axios from 'axios';

const UploadPage = () => {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState('idle'); // idle, uploading, processing, complete
  const [progress, setProgress] = useState(0);

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const simulateUpload = () => {
    setStatus('uploading');
    setProgress(0);
    
    // Simulate AI Processing Experience
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setStatus('complete');
          return 100;
        }
        return prev + 5;
      });
    }, 150);
  };

  return (
    <div className="h-full flex flex-col items-center justify-center py-12 max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">Initialize Academic Intelligence</h1>
        <p className="text-slate-400 text-lg">Upload your academic dataset to activate the GradeGenie prediction engine.</p>
      </div>

      {status === 'idle' && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full"
        >
          <div 
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            className="border-2 border-dashed border-cyan-500/50 rounded-2xl bg-slate-900/50 backdrop-blur-sm p-16 flex flex-col items-center justify-center text-center hover:bg-slate-800/50 transition-colors cursor-pointer"
          >
            <input 
              type="file" 
              id="file-upload" 
              className="hidden" 
              accept=".csv"
              onChange={handleFileChange}
            />
            <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-cyan-500/20 flex items-center justify-center mb-6 neon-glow">
                <Upload className="w-10 h-10 text-cyan-400" />
              </div>
              <h3 className="text-2xl font-semibold text-white mb-2">Drop Academic Dataset Here</h3>
              <p className="text-slate-400">Supports CSV, XLSX files</p>
            </label>
            
            {file && (
              <div className="mt-8 p-4 bg-slate-800 rounded-lg flex items-center gap-3 border border-slate-700 w-full max-w-md">
                <File className="w-6 h-6 text-blue-400" />
                <span className="text-white flex-1 text-left truncate">{file.name}</span>
                <span className="text-slate-400 text-sm">{(file.size / 1024).toFixed(2)} KB</span>
              </div>
            )}

            {file && (
              <button 
                onClick={simulateUpload}
                className="mt-8 px-8 py-4 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-lg hover:opacity-90 neon-glow transition-opacity"
              >
                Activate Intelligence
              </button>
            )}
          </div>
        </motion.div>
      )}

      {status === 'uploading' && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="w-full max-w-2xl"
        >
          <div className="glass-card p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-cyan-400/10 animate-pulse"></div>
            
            <h2 className="text-2xl font-bold text-cyan-400 mb-8">
              {progress < 30 ? "Reading Student Records..." :
               progress < 60 ? "Analyzing Academic Patterns..." :
               progress < 90 ? "Building Prediction Models..." :
               "Activating GradeGenie Intelligence..."}
            </h2>
            
            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden mb-4">
              <div 
                className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <div className="text-slate-400 font-mono">{progress}% Complete</div>
          </div>
        </motion.div>
      )}

      {status === 'complete' && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-3xl"
        >
          <div className="glass-card p-12 text-center">
            <div className="w-24 h-24 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-emerald-400" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">AI Intelligence Activated Successfully</h2>
            <p className="text-slate-400 mb-12">GradeGenie has processed your dataset.</p>

            <div className="grid grid-cols-2 gap-4 text-left">
              <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700">
                <span className="text-xl">✅</span> <span className="text-white ml-2">1,248 Records Processed</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700">
                <span className="text-xl">🧠</span> <span className="text-white ml-2">86 Risks Identified</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700">
                <span className="text-xl">📊</span> <span className="text-white ml-2">12 Trends Discovered</span>
              </div>
              <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20">
                <span className="text-xl">⚠</span> <span className="text-rose-400 ml-2 font-medium">18 Need Immediate Attention</span>
              </div>
            </div>

            <button 
              onClick={() => window.location.href = '/dashboard'}
              className="mt-12 px-8 py-4 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold hover:opacity-90 transition-opacity"
            >
              Go to Command Center
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default UploadPage;
