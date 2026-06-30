import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="card product-card">
      <Link to={`/product/${product.id}`} className="product-card__link">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          width="600"
          height="450"
          className="product-card__img"
        />
        <div className="product-card__body">
          <span className="badge">{product.category}</span>
          <h3>{product.name}</h3>
          <p className="price">${product.price.toFixed(2)}</p>
          <p className="rating">★ {product.rating}</p>
        </div>
      </Link>
      <button
        className="btn btn-primary"
        onClick={() => addToCart(product)}
        aria-label={`Add ${product.name} to cart`}
      >
        Add to Cart
      </button>
    </div>
  );
}
