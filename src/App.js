import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import InvitationPage from './components/InvitationPage';
import GiftPage from './components/GiftPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<InvitationPage />} />
          <Route path="/gift" element={<GiftPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
