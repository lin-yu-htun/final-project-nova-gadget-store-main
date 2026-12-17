import React from "react";
import { Link } from "react-router-dom";
import Hero from "../../components/Hero/Hero";
import ArrowRightIcon from "../../assets/icons/ArrowRightIcon";
import "./Home.css";
import { products, categories } from "../../data/products";
import ProductCard from "../../components/ProductCard/ProductCard";
import CategoryCard from "../../components/CategoryCard/CategoryCard";

const Home = () => {
  const featuredProducts = products.slice(0, 4);
  const previewCategories = categories.slice(0, 4);
  return (
    <>
      <Hero />

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-title">Featured Products</h2>
              <p className="section-subtitle">
                Hand-picked best sellers this week.
              </p>
            </div>

            <Link to="/shop" className="link-accent">
              View All <ArrowRightIcon />
            </Link>
          </div>

          <div className="grid-products">
            {featuredProducts.map((product) => (
              <ProductCard product={product} key={product.id} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-title">Shop By Category</h2>
              <p className="section-subtitle">
                Find exactly what you are looking for.
              </p>
            </div>
            <Link to="/categories" className="link-accent">
              All Categories
              <ArrowRightIcon />
            </Link>
          </div>
          <div className="grid-categories-preview">
            {previewCategories.map((category) => (
              <CategoryCard key-={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
