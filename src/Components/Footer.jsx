import React from "react";
import "../Assets/CSS/Footer.css";
import { FaArrowRight } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Left Section */}
        <div className="footer-left">
          <img
            src="https://cdn.shopify.com/s/files/1/0057/8938/4802/files/Boat-Logo_2.png"
            alt="boat"
            className="footer-logo"
          />

          <h2>Subscribe to our email alerts!</h2>

          <div className="subscribe-box">
            <input
              type="email"
              placeholder="Enter your email address"
            />
            <button>
              <FaArrowRight />
            </button>
          </div>
        </div>

        {/* Shop */}
        <div className="footer-links">
          <h3>Shop</h3>

          <a href="/">True Wireless Earbuds</a>
          <a href="/">Wireless Speakers</a>
          <a href="/">Smart Watches</a>
          <a href="/">Headphones</a>
          <a href="/">Home Audio</a>
          <a href="/">Trimmers</a>
          <a href="/">Refer & Earn</a>
        </div>

        {/* Help */}
        <div className="footer-links">
          <h3>Help</h3>

          <a href="/">Track Your Order</a>
          <a href="/">Warranty & Support</a>
          <a href="/">Return Policy</a>
          <a href="/">Service Centers</a>
          <a href="/">Bulk Orders</a>
          <a href="/">Why Buy Direct</a>
        </div>

        {/* Company */}
        <div className="footer-links">
          <h3>Company</h3>

          <a href="/">About boAt</a>
          <a href="/">News</a>
          <a href="/">Read Our Blog</a>
          <a href="/">Careers</a>
          <a href="/">Security</a>
          <a href="/">Investor Relations</a>
        </div>

      </div>

    </footer>
  );
}