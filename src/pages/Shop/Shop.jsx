import { useEffect, useState } from "react";
import "./Shop.css";
import { categories, products } from "../../data/products";
import ProductCard from "../../components/ProductCard/ProductCard";
import { useSearchParams } from "react-router-dom";

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const categoryValueFromURL = searchParams.get("category");

  console.log(categoryValueFromURL);

  const [activeCategory, setActiveCategory] = useState(() => {
    return categoryValueFromURL || "all";
  });

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");

  useEffect(() => {
    const currentCategoryFromURL = searchParams.get("category") || "all";

    if (activeCategory !== currentCategoryFromURL) {
      if (activeCategory === "all") {
        setSearchParams({}, { replace: true });
      } else {
        setSearchParams({ category: activeCategory }, { replace: true });
      }
    }

    // Method2
    // const currentCategoryInURL = searchParams.get("category");
    // if (activeCategory !== currentCategoryInURL) {
    //   const newParams = new URLSearchParams(searchParams);

    //   if (activeCategory === "all") {
    //     newParams.delete("category");
    //   } else {
    //     newParams.set("category", activeCategory);
    //   }
    //   setSearchParams(newParams, { replace: true });
    // }
  }, [activeCategory, setSearchParams]);

  let visibleProducts = products.filter((product) => {
    const matchCategory =
      activeCategory === "all" || activeCategory === product.category;

    const matchSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });

  console.log(visibleProducts);

  if (sort === "price-asc") {
    visibleProducts = [...visibleProducts].sort((a, b) => a.price - b.price);
  } else if (sort === "price-desc") {
    visibleProducts = [...visibleProducts].sort((a, b) => b.price - a.price);
  } else if (sort === "rating") {
    visibleProducts = [...visibleProducts].sort((a, b) => b.rating - a.rating);
  }

  return (
    <section className="section">
      <div className="container">
        <header className="shop-header">
          <h1 className="section-title">Shop All Products</h1>
          <p className="section-subtitle">
            {visibleProducts.length} products available
          </p>
        </header>

        <div className="shop-toolbar">
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search products..."
            className="shop-search"
          />

          <select
            className="shop-sort"
            value={sort}
            onChange={(event) => setSort(event.target.value)}
          >
            <option value="default">Sort: Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>

        <div className="shop-filters">
          <button
            className={`filter-chip ${activeCategory === "all" ? "active" : ""}`}
            onClick={() => setActiveCategory("all")}
          >
            All
          </button>

          {categories.map((category) => (
            <button
              key={category.id}
              className={`filter-chip ${activeCategory === category.id ? "active" : ""}`}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>
        {visibleProducts.length === 0 ? (
          <div className="empty-state">
            <h3>No Product Found</h3>
            <p>Try a different search or category</p>
          </div>
        ) : (
          <div className="grid-products">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Shop;
