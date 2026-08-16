import React from "react";
import { Link } from "react-router-dom";
import { getCollection } from "../data/api";
import "../Assets/CSS/Product.css";

export default function Product() {
  const products = getCollection("products");

  return (
    <div className="product-section">
      <div className="d-flex justify-content-between align-items-center mb-3 px-1">
        <h2 className="sale-title">Big <span>Deals</span></h2>
        <span className="view-all">Slide to view →</span>
      </div>
      <div className="product-container">
        {products.map((el) => (
          <Link key={el.id} to={`/${el.category}`} className="product-card">
            <div className="badge">🔥 EXTRA ₹100 OFF</div>
            <div className="image-box"><img src={el.image} alt={el.name} loading="lazy" /></div>
            <div className="feature-bar"><span>100 Hours Playback</span><span>⭐ 4.8</span></div>
            <div className="product-info">
              <h3>{el.name}</h3><hr />
              <div className="price-row">
                <div><h2>₹{el.price}</h2><div className="mrp"><del>₹4,999</del><span>{el.off}% off</span></div></div>
                <div className="colors"><span className="c1"></span><span className="c2"></span><span className="c3"></span><span>+2</span></div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
