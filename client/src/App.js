import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Me from './pages/me';
import News from './pages/News';

import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/me" element={<Me />} />
          <Route path="/News" element={<News />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;