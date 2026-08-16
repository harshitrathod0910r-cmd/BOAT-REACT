import React from "react";
import { getCollection } from "../data/api";
import { Link } from "react-router-dom";
import "../Assets/CSS/Personalization.css";

export default function Personalization() {
  const products = getCollection("featuredproducts");

  return (<div className="personalization-section">
  <div className="d-flex justify-content-between align-items-center mb-3">
    <h2 className="personalization-title">
      Special Range — <span>Personalised Products</span>
    </h2>
  </div>

  <div className="personalization-container">
    {products.map((el) => (
      <Link
        key={el.id}
        to={`/${el.category}`}
        className="personalization-card"
      >
        <div className="personalization-left">

          <div className="personalization-offer-tag">
            🔥 Engraving Available
          </div>

          <img
            src={el.image}
            alt={el.name}
            className="personalization-image"
          />

          <div className="personalization-playback">
            40 Hours Playback
          </div>

        </div>

        <div className="personalization-right">

          <div className="personalization-rating-row">
            <span>⭐ {el.rating}</span>
            <span>| {el.reviews}</span>

            <span className="personalization-best-seller">
              🏆 Best Seller
            </span>
          </div>

          <h3 className="personalization-name">
            {el.name}
          </h3>

          <div className="personalization-price-row">

            <span className="personalization-price">
              ₹{el.price}
            </span>

            <span className="personalization-old-price">
              ₹{Math.round(el.price * 2)}
            </span>

            <span className="personalization-discount">
              {el.off}% off
            </span>

          </div>

          <div className="personalization-feature-tags">
            <span>ASAP™ Charge</span>
            <span>IWP Technology</span>
          </div>

          <button className="personalization-btn">
            View Product
          </button>

        </div>
      </Link>
    ))}
  </div>
</div>
  );
}