import React from 'react';
import './Products.css';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import MediaCard from '../Cards/MediaCard.jsx'; // Adjust the import path as necessary

const Products = () => {
  return (
    <div className="products-wrapper">
      <Navbar />
      <div className="products-container">
        <h1 className="products-title">Our Products</h1>
        <div className="products-grid">
            <div className="card-item" ><MediaCard/></div>
            <div className="card-item" ><MediaCard/></div>
            <div className="card-item" ><MediaCard/></div>
            <div className="card-item" ><MediaCard/></div>
            <div className="card-item" ><MediaCard/></div>
            <div className="card-item" ><MediaCard/></div>
            <div className="card-item" ><MediaCard/></div>
            <div className="card-item" ><MediaCard/></div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Products;
