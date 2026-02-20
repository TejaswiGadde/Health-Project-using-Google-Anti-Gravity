import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import SearchScreen from './components/SearchScreen';
import ResultsScreen from './components/ResultsScreen';
import { Activity } from 'lucide-react';
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <header className="header">
          <a href="/" className="logo-container">
            <Activity className="logo-icon" size={28} />
            <span className="logo-text">Order Service</span>
          </a>
        </header>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<SearchScreen />} />
            <Route path="/results/:procedureCode" element={<ResultsScreen />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
