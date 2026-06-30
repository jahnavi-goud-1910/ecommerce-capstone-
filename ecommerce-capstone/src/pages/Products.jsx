import { useMemo, useState } from "react";
import products, { categories } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesQuery = p.name.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = category === "All" || p.category === category;
      return matchesQuery && matchesCategory;
    });
  }, [query, category]);

  return (
    <section className="section">
      <div className="section__header">
        <h2>All Products</h2>
      </div>

      <div className="filters">
        <input
          type="text"
          placeholder="Search products…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="filters__search"
        />
        <div className="filters__chips">
          {categories.map((c) => (
            <button
              key={c}
              className={"chip" + (c === category ? " chip--active" : "")}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="empty-state">No products match your search.</p>
      ) : (
        <div className="grid">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </section>
  );
}
