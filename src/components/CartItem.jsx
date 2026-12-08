import { useDispatch, useSelector } from 'react-redux';
import {
  removeItem,
  updateQuantity,
  selectCartItems,
} from '../features/cart/CartSlice.jsx';

const CartItem = ({ onContinueShopping }) => {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);

  // Adds one more of the same plant.
  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  // Removes one plant; the last one is taken out of the cart completely.
  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  // Deletes the whole line from the cart.
  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  const handleCheckoutShopping = (e) => {
    alert('Functionality to be added for future reference');
  };

  const handleContinueShopping = (e) => {
    onContinueShopping(e);
  };

  // Price of a single line in the cart.
  const calculateTotalCost = (item) => {
    return `$${(item.quantity * item.cost).toFixed(2)}`;
  };

  // Price of everything in the cart.
  const calculateTotalAmount = () => {
    const totalAmount = cartItems.reduce(
      (total, item) => total + item.quantity * item.cost,
      0
    );
    return `$${totalAmount.toFixed(2)}`;
  };

  return (
    <div className="cart-container">
      <h2 className="cart-title">Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <p className="cart-empty">
          Your cart is empty. Head back to the plants and pick a favourite.
        </p>
      ) : (
        <div className="cart-items">
          {cartItems.map((item) => (
            <div className="cart-item" key={item.name}>
              <img
                src={item.image}
                alt={item.name}
                className="cart-item-image"
              />

              <div className="cart-item-details">
                <h3 className="cart-item-name">{item.name}</h3>
                <p className="cart-item-cost">${item.cost}</p>
                <p className="cart-item-total">
                  {`Total: ${calculateTotalCost(item)}`}
                </p>
              </div>

              <div className="cart-item-quantity">
                <button
                  type="button"
                  className="cart-item-decrement"
                  onClick={() => handleDecrement(item)}
                  aria-label={`Remove one ${item.name}`}
                >
                  -
                </button>
                <span className="cart-item-quantity-value">{item.quantity}</span>
                <button
                  type="button"
                  className="cart-item-increment"
                  onClick={() => handleIncrement(item)}
                  aria-label={`Add one more ${item.name}`}
                >
                  +
                </button>
              </div>

              <button
                type="button"
                className="cart-item-delete"
                onClick={() => handleRemove(item)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="cart-summary">
        <p className="cart-total-amount">
          {`Total Cart Amount: ${calculateTotalAmount()}`}
        </p>

        <div className="cart-actions">
          <button
            type="button"
            className="get-started-button1"
            onClick={handleCheckoutShopping}
          >
            Checkout
          </button>
          <button
            type="button"
            className="get-started-button"
            onClick={handleContinueShopping}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
