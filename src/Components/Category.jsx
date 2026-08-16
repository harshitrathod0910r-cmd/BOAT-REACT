import React, { useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getCollection } from "../data/api";
import "../Assets/CSS/Category.css";

export default function Category() {
  const { category } = useParams();
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const state = getCollection(category);

  const filteredProducts = useMemo(() => [...state]
    .filter((item) => item.name?.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => sort === "low" ? a.price - b.price : sort === "high" ? b.price - a.price : 0), [state, search, sort]);

  return (
    <div className="category-section">
      <div className="category-toolbar">
        <input type="text" className="form-control" placeholder="Search Product..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <select className="form-select" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="">Sort By</option><option value="low">Price : Low to High</option><option value="high">Price : High to Low</option>
        </select>
      </div>
      <h2 className="text-center mb-4">{category} Products</h2>
      {filteredProducts.length === 0 ? <p className="text-center text-muted">No products found.</p> :
        <div className="category-container">
          {filteredProducts.map((el) => (
            <Link key={el.id} to={`/${category}/${el.id}`} className="category-card">
              <img src={el.image} alt={el.name} loading="lazy" />
              <div className="category-body"><h5>{el.name}</h5><p>{category}</p><h4>₹{el.price}</h4><span className="btn btn-warning w-100">View Details</span></div>
            </Link>
          ))}
        </div>}
    </div>
  );
}
