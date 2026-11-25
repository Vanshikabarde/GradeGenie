import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Dashboard from './pages/Dashboard';
import UploadPage from './pages/Upload';
import Chatbot from './pages/Chatbot';
import Predictions from './pages/Predictions';
import Insights from './pages/Insights';
import Reports from './pages/Reports';

// Placeholder components for remaining minor routes
const PlaceholderPage = ({ title }) => (
  <div className="h-full flex items-center justify-center">
    <h1 className="text-3xl text-slate-400 font-medium">{title} - Coming Soon</h1>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/upload" element={<UploadPage />} />
          <Route path="/chatbot" element={<Chatbot />} />
          <Route path="/predictions" element={<Predictions />} />
          <Route path="/students" element={<Insights />} /> {/* Routing students to insights as they serve similar purposes now */}
          <Route path="/reports" element={<Reports />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
