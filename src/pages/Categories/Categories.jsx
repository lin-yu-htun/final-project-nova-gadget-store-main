import { categories } from "../../data/products";
import CategoryCard from "../../components/CategoryCard/CategoryCard";
import "./Categories.css";

function Categories() {
  return (
    <section className="section">
      <div className="container">
        <header className="categories-header">
          <h1 className="section-title">Browse Categories</h1>
          <p className="section-subtitle">
            Find the right gear for your needs — from immersive audio to
            pro-level gaming.
          </p>
        </header>

        <div className="grid-categories">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;
