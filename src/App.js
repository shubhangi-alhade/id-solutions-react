import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Product from './pages/Product';
import Demo from './pages/Demo';
import Clients from './pages/Client';
import Terms from './pages/Terms';
import PaymentTerms from './pages/PaymentTerms';
import Contact from './pages/Contact';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/product" element={<Product />} />
          <Route path="/demo" element={<Demo />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/payment-terms" element={<PaymentTerms />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
