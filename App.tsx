
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Vocabulary from './pages/Vocabulary';
import Writing from './pages/Writing';
import Pricing from './pages/Pricing';
import PaymentStatus from './pages/PaymentStatus';

const App: React.FC = () => {
  return (
    <Router>
      <div className="flex h-screen bg-slate-950 overflow-hidden text-slate-100">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-auto">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/vocabulary" element={<Vocabulary />} />
              <Route path="/writing" element={<Writing />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/payment-status" element={<PaymentStatus />} />
              <Route path="/practice" element={
                <div className="p-8 mt-16 ml-0 md:ml-64 flex flex-col items-center justify-center min-h-[60vh]">
                  <h2 className="text-2xl font-bold text-slate-600 italic">Mô-đun Luyện tập đang phát triển...</h2>
                </div>
              } />
              <Route path="/exam" element={
                <div className="p-8 mt-16 ml-0 md:ml-64 flex flex-col items-center justify-center min-h-[60vh]">
                  <h2 className="text-2xl font-bold text-slate-600 italic">Hệ thống Thi thử đang phát triển...</h2>
                </div>
              } />
              <Route path="/contribute" element={
                <div className="p-8 mt-16 ml-0 md:ml-64 flex flex-col items-center justify-center min-h-[60vh]">
                  <h2 className="text-2xl font-bold text-slate-600 italic">Cổng đóng góp đang phát triển...</h2>
                </div>
              } />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
};

export default App;
