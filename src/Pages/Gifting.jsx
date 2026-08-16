import React from "react";
import { getCollection } from "../data/api";
import { Link } from "react-router-dom";
import "../Assets/CSS/Featuredproduct.css";
import Giftingbanner from "../Components/Giftingbanner"

export default function FeaturedProduct() {
  const featuredProducts = getCollection("giftingstore");

  return (
    <>
    <Giftingbanner/>
    <div className="featured-section">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="featured-title">
          Featured <span>Products</span>
        </h2>

        <a href="/" className="featured-view-all">
          slide to view
        </a>
      </div>

      <div className="featured-container">
        {featuredProducts.map((el) => (
          <Link
            key={el.id}
            to={`/${el.category}`}
            className="featured-card"
          >
            <div className="featured-badge">
              🔥 EXTRA ₹100 OFF
            </div>

            <div className="featured-image-box">
              <img src={el.image} alt={el.name} />
            </div>

            <div className="featured-bar">
              <span>100 Hours Playback</span>
              <span>⭐ 4.8</span>
            </div>

            <div className="featured-info">
              <h3>{el.name}</h3>

              <hr />

              <div className="featured-price-row">
                <div>
                  <h2>₹{el.price}</h2>

                  <div className="featured-mrp">
                    <del>₹4,999</del>

                    <span>{el.off}% off</span>
                  </div>
                </div>

                <div className="featured-colors">
                  <span className="featured-c1"></span>
                  <span className="featured-c2"></span>
                  <span className="featured-c3"></span>
                  <span>+2</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
    </>
  );
}