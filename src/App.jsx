import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from '../src/components/Pages/Home';
import About from '../src/components/Pages/About';
import Register from '../src/components/Pages/Register';
import Login from '../src/components/Pages/Login';
import Contactus from '../src/components/Pages/Contactus';
import Products from '../src/components/Pages/Products';

const App = () => {
  return (
    <Router>
      <div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contacts" element={<Contactus />} />
          <Route path="/products" element={<Products />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
