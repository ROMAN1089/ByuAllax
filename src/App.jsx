import React from 'react';
import { BrowserRouter, Routes, Route, NavLink, useNavigate } from 'react-router-dom';
import { Map, BookOpen } from 'lucide-react';
import MapScreen from './screens/MapScreen';
import NodeDetailScreen from './screens/NodeDetailScreen';
import TutorialScreen from './screens/TutorialScreen';
import './index.css';

function BottomNav() {
  return (
    <nav className="bottom-nav">
      <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        <Map size={24} />
        <span>Сеть</span>
      </NavLink>
      <NavLink to="/tutorial" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        <BookOpen size={24} />
        <span>Академия</span>
      </NavLink>
    </nav>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <div className="content-area">
          <Routes>
            <Route path="/" element={<MapScreen />} />
            <Route path="/node/:id" element={<NodeDetailScreen />} />
            <Route path="/tutorial" element={<TutorialScreen />} />
          </Routes>
        </div>
        <BottomNav />
      </div>
    </BrowserRouter>
  );
}

export default App;
