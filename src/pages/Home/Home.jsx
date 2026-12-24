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

      {/* Featured Products Section */}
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
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Shop By Category Section */}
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
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* Promotional Banner Section */}
      <section className="section">
        <div className="container">
          <div className="promo-banner">
            <div className="promo-text">
              <span className="hero-badge">
                <span className="dot" /> Limited Time
              </span>

              <h2>
                Save up to <span className="text-accent">40%</span> on Gaming
                Gear
              </h2>

              <p>Upgrade your setup with our biggest sale of the season.</p>

              <Link to="/shop?category=gaming" className="btn-primary">
                Shop Gaming
              </Link>
            </div>

            <div className="promo-image">
              <img
                src="https://images.unsplash.com/photo-1542751371-adc38448a05e?w=900"
                alt="Gaming setup promotional banner"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
