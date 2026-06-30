import { Link } from "react-router-dom";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const featured = products.slice(0, 4);

  return (
    <>
      <section className="hero">
        <div className="hero__content">
          <h1>Gear up for what's next.</h1>
          <p>
            Thoughtfully designed products for everyday life — audio,
            wearables, home, and more. Fast shipping, fair prices.
          </p>
          <Link to="/products" className="btn btn-primary btn-lg">
            Shop All Products
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="section__header">
          <h2>Featured Products</h2>
          <Link to="/products" className="link">
            View all →
          </Link>
        </div>
        <div className="grid">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}
