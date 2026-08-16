import React from "react";
import { getCollection } from "../data/api";
import { Link } from "react-router-dom";
import "../Assets/CSS/Corporate.css";
import Corporatebanner from "../Components/Corporatebanner";

export default function Corporate() {
  const products = getCollection("Corporate");

  const categories = [
  {
    title: "Best Sellers",
    image:"https://www.boat-lifestyle.com/cdn/shop/files/best_seller_small.svg?v=1748341370",
    link: "/",
  },
  {
    title: "True Wireless Earbuds",
    image: "https://www.boat-lifestyle.com/cdn/shop/files/tws_aa22d83e-8823-4d76-91e9-e75fd34fb51d_small.png?v=1748428298",
    link: "/earbuds",
  },
  {
    title: "Neckbands",
    image: "https://www.boat-lifestyle.com/cdn/shop/files/neckband_660318e8-a68d-4572-bf8f-359f22319765_small.png?v=1748428772",
    link: "/neckband",
  },
  {
    title: "Smart Watches",
    image:"https://www.boat-lifestyle.com/cdn/shop/files/smartwatch_4b47c9df-5ea9-4149-9cf8-ff5a9c8f5cc1_small.png?v=1748428298" ,
    link: "/watch",
  },
  {
    title: "Wireless Speakers",
    image: "https://www.boat-lifestyle.com/cdn/shop/files/WS_small.png?v=1748428298",
    link: "/spaeaker",
  },
  {
    title: "Powerbanks",
    image: "https://www.boat-lifestyle.com/cdn/shop/files/Powerbank_978fc76c-bfa8-4923-93e4-a4a40f4269fb_small.png?v=1748428298",
    link: "/powerbank",
  }
];

  return (
<>
    <Corporatebanner/>

     <h2 className="featured-title" style={{marginLeft:"5%"}}>
          Boat Categories
        </h2>
    <div className="category-navbar">
      
  {categories.map((item, index) => (
    <Link
      key={index}
      to={item.link}
      className="category-item text-decoration-none"
    >
      <img src={item.image} alt={item.title} />
      <p>{item.title}</p>
    </Link>
  ))}
</div>
    <div className="featured-section">
   <div className="corporate-product-section">
  <div className="d-flex justify-content-between align-items-center mb-3">
    <h2 className="corporate-sale-title">
      Boat Corporate <span>Orders</span>
    </h2>

    <a href="/" className="corporate-view-all">
      Slide to View
    </a>
  </div>

  <div className="corporate-product-container">
    {products.map((el) => (
      <Link
        key={el.id}
        to={`/${el.category}`}
        className="corporate-product-card text-decoration-none"
      >
        <div className="corporate-badge">
          {el.off}% OFF
        </div>

        <div className="corporate-image-box">
          <img src={el.image} alt={el.name} />
        </div>

        <div className="corporate-feature-bar">
          <span>⭐ Trending</span>
          <span>🚚 Free Delivery</span>
        </div>

        <div className="corporate-product-info">
          <h3>{el.name}</h3>

          <hr />

          <div className="corporate-price-row">
            <div>
              <h2>₹{el.price}</h2>

              <div className="corporate-mrp">
                <del>₹{el.price + 1000}</del>
                <span>{el.off}% Off</span>
              </div>
            </div>

            <div className="corporate-colors">
              <div className="cc1"></div>
              <div className="cc2"></div>
              <div className="cc3"></div>
              <span>+2</span>
            </div>
          </div>
        </div>
      </Link>
    ))}
  </div>
</div>
    </div>
    </>
  );
}