import { Link, useParams, useNavigate } from "react-router-dom";
import products from "../data/products";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <section className="section">
        <p className="empty-state">Product not found.</p>
        <Link to="/products" className="btn btn-secondary">
          ← Back to products
        </Link>
      </section>
    );
  }

  return (
    <section className="section product-detail">
      <button onClick={() => navigate(-1)} className="link back-link">
        ← Back
      </button>
      <div className="product-detail__grid">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="product-detail__img"
        />
        <div>
          <span className="badge">{product.category}</span>
          <h1>{product.name}</h1>
          <p className="rating">★ {product.rating} rating</p>
          <p className="price price--lg">${product.price.toFixed(2)}</p>
          <p className="product-detail__desc">{product.description}</p>
          <p className="stock">
            {product.stock > 0
              ? `${product.stock} in stock`
              : "Out of stock"}
          </p>
          <button
            className="btn btn-primary btn-lg"
            onClick={() => addToCart(product)}
            disabled={product.stock === 0}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  );
}
