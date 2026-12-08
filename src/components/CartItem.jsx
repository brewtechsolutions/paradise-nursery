import { useDispatch, useSelector } from 'react-redux';
import {
  removeItem,
  selectCartItems,
  selectCartTotal,
  updateQuantity,
} from '../features/cart/CartSlice.jsx';

const formatPrice = (price) => `$${price.toFixed(2)}`;

export default function CartItem() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);

  const handleQuantityChange = (id, quantity) => {
    dispatch(updateQuantity({ id, quantity }));
  };

  const handleRemove = (id) => {
    dispatch(removeItem(id));
  };

  if (items.length === 0) {
    return (
      <section className="page cart-page">
        <h1 className="page-title">Shopping Cart</h1>
        <div className="cart-empty">
          <p className="cart-empty-icon" aria-hidden="true">
            🪴
          </p>
          <h2>Your cart is empty</h2>
          <p>
            Nothing here yet. Browse the greenhouse and add a plant to get
            started.
          </p>
          <a className="btn btn-primary" href="#/products">
            Continue Shopping
          </a>
        </div>
      </section>
    );
  }

  return (
    <section className="page cart-page">
      <h1 className="page-title">Shopping Cart</h1>

      <div className="cart-layout">
        <ul className="cart-items">
          {items.map((item) => (
            <li className="cart-item" key={item.id}>
              <img
                src={item.image}
                alt={item.name}
                className="cart-item-image"
                width="120"
                height="120"
              />

              <div className="cart-item-details">
                <h2 className="cart-item-name">{item.name}</h2>
                <p className="cart-item-category">{item.category}</p>
                <p className="cart-item-price">{formatPrice(item.price)} each</p>
              </div>

              <div className="cart-item-quantity">
                <label htmlFor={`qty-${item.id}`}>Quantity</label>
                <div className="quantity-control">
                  <button
                    type="button"
                    className="quantity-btn"
                    onClick={() =>
                      handleQuantityChange(item.id, item.quantity - 1)
                    }
                    aria-label={`Decrease quantity of ${item.name}`}
                  >
                    &minus;
                  </button>
                  <input
                    id={`qty-${item.id}`}
                    type="number"
                    min="0"
                    value={item.quantity}
                    onChange={(event) =>
                      handleQuantityChange(item.id, Number(event.target.value))
                    }
                  />
                  <button
                    type="button"
                    className="quantity-btn"
                    onClick={() =>
                      handleQuantityChange(item.id, item.quantity + 1)
                    }
                    aria-label={`Increase quantity of ${item.name}`}
                  >
                    +
                  </button>
                </div>
              </div>

              <p className="cart-item-subtotal">
                {formatPrice(item.price * item.quantity)}
              </p>

              <button
                type="button"
                className="btn btn-danger remove-item"
                onClick={() => handleRemove(item.id)}
                aria-label={`Remove ${item.name} from cart`}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>

        <aside className="cart-summary">
          <h2>Order Summary</h2>
          <p className="cart-summary-row">
            <span>Items</span>
            <span>{items.length}</span>
          </p>
          <p className="cart-summary-row">
            <span>Subtotal</span>
            <span>{formatPrice(total)}</span>
          </p>
          <p className="cart-summary-row">
            <span>Delivery</span>
            <span>Free</span>
          </p>
          <p className="cart-total">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </p>
          <button type="button" className="btn btn-primary checkout-btn">
            Checkout
          </button>
          <a className="cart-continue" href="#/products">
            Continue shopping
          </a>
        </aside>
      </div>
    </section>
  );
}
