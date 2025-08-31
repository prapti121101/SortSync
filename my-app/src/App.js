import React from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar/Navbar';
import './components/Navbar/Navbar.css'
import Footer from './components/Footer/Footer.js';
import './components/Footer/Footer.css';
import Home from './components/Home/Home';
import Algo from './components/Sorting/Algo';
import Bst from './components/Optimalbst/Bst';

const App = () => {
  return (
    <div>
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/algorithms" element={<Algo />} />
          <Route path="/bst" element={<Bst />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;


