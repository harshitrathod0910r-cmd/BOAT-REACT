import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { myAction } from "../Redux/Action";
import { getProduct } from "../data/api";
import "../Assets/CSS/Productdetail.css";

export default function Productdetail() {
  const [state, setState] = useState(null);
  const { category, id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    setState(getProduct(category, id));
  }, [category, id]);

  if (!state) return <div className="container py-5 text-center"><h2>Product not found</h2></div>;

  const requireLogin = () => {
    if (!localStorage.getItem("user")) {
      alert("Please Login First");
      navigate("/login");
      return false;
    }
    return true;
  };

  const addToCart = () => {
    if (!requireLogin()) return;
    dispatch(myAction(state));
    alert("Product Added to Cart");
  };

  const handleBuyNow = () => {
    if (!requireLogin()) return;
    dispatch(myAction(state));
    navigate("/cart");
  };

  const getStars = (rating = 0) => "★".repeat(Math.floor(rating)) + "☆".repeat(5 - Math.floor(rating));

  return (
    <div className="product-container product-detail-page">
      <div className="product-image"><img src={state.image} alt={state.name} /></div>
      <div className="product-details">
        <h1>{state.name}</h1>
        <div className="rating">{getStars(state.rating)} ({state.rating || 0})</div>
        <h2 className="price">₹{state.price}</h2>
        <p className="offer">Inclusive of all taxes</p>
        <p className="stock">{state.stock ? "✔ In Stock" : "❌ Out of Stock"}</p>
        <hr />
        <h5>Product Features</h5>
        <ul><li>Premium Quality</li><li>1 Year Warranty</li><li>Fast Delivery</li><li>Easy Returns</li></ul>
        <div className="btn-group-custom">
          <button className="cart-btn" disabled={!state.stock} onClick={addToCart}>{state.stock ? "Add to Cart" : "Out of Stock"}</button>
          <button className="buy-btn" disabled={!state.stock} onClick={handleBuyNow}>Buy Now</button>
        </div>
      </div>
    </div>
  );
}
