import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart, setQty, clearCart, total } = useCart();

  if (cart.length === 0) {
    return (
      <section className="section">
        <h2>Your Cart</h2>
        <p className="empty-state">Your cart is empty.</p>
        <Link to="/products" className="btn btn-primary">
          Browse Products
        </Link>
      </section>
    );
  }

  return (
    <section className="section">
      <h2>Your Cart</h2>
      <div className="cart-list">
        {cart.map((item) => (
          <div className="cart-row" key={item.id}>
            <img src={item.image} alt={item.name} loading="lazy" className="cart-row__img" />
            <div className="cart-row__info">
              <h4>{item.name}</h4>
              <p className="price">${item.price.toFixed(2)}</p>
            </div>
            <input
              type="number"
              min="1"
              value={item.qty}
              onChange={(e) => setQty(item.id, parseInt(e.target.value, 10) || 1)}
              className="cart-row__qty"
              aria-label={`Quantity for ${item.name}`}
            />
            <p className="cart-row__subtotal">
              ${(item.qty * item.price).toFixed(2)}
            </p>
            <button
              className="btn btn-ghost"
              onClick={() => removeFromCart(item.id)}
              aria-label={`Remove ${item.name}`}
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <p>
          Total: <strong>${total.toFixed(2)}</strong>
        </p>
        <div className="cart-summary__actions">
          <button className="btn btn-secondary" onClick={clearCart}>
            Clear Cart
          </button>
          <button
            className="btn btn-primary"
            onClick={() => alert("Checkout flow is out of scope for this demo. 🎉")}
          >
            Checkout
          </button>
        </div>
      </div>
    </section>
  );
}
