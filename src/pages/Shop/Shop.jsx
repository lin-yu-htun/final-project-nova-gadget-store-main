import { useState } from "react";
import "./Shop.css";
import { categories } from "../../data/products";

const Shop = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");
  return (
    <section className="section">
      <div className="container">
        <header className="shop-header">
          <h1 className="section-title">Shop ALl Products</h1>
          <p className="section-subtitle">12 products available</p>
        </header>
        <div className="shop-toolbar">
          <input
            type="text"
            value={search}
            onClick={(event) => setSearch(event.target.value)}
            placeholder="Search products..."
            className="shop-search"
          />
          <select
            className="shop-sort"
            value={sort}
            onClick={(event) => setSort(event.target.value)}
          >
            <option value="default">Sort: Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Highest Reated</option>
          </select>
        </div>
        <div className="shop-filters">
          <button
            className="filter-chip"
            onChange={() => setActiveCategory("all")}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              className="filter-chip"
              onChange={() => setActiveCategory(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Shop;
