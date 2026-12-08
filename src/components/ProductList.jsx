import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import CartItem from './CartItem.jsx';
import { addItem } from '../features/cart/CartSlice.jsx';

// The catalogue is grouped into categories; every plant carries the three
// fields the shop needs: a name, a picture and a price.
export const plantsArray = [
  {
    category: 'Succulents',
    plants: [
      {
        name: 'Aloe Vera',
        image: '/images/aloe-vera.jpg',
        cost: 22.75,
      },
      {
        name: 'Jade Plant',
        image: '/images/jade-plant.jpg',
        cost: 19.99,
      },
      {
        name: 'Snake Plant',
        image: '/images/snake-plant.jpg',
        cost: 28.5,
      },
      {
        name: 'Echeveria',
        image: '/images/echeveria.jpg',
        cost: 14.25,
      },
      {
        name: 'Haworthia',
        image: '/images/haworthia.jpg',
        cost: 12.0,
      },
      {
        name: 'Sedum',
        image: '/images/sedum.jpg',
        cost: 11.5,
      },
    ],
  },
  {
    category: 'Tropical Foliage',
    plants: [
      {
        name: 'Monstera Deliciosa',
        image: '/images/monstera.jpg',
        cost: 45.0,
      },
      {
        name: 'Fiddle Leaf Fig',
        image: '/images/fiddle-leaf-fig.jpg',
        cost: 62.0,
      },
      {
        name: 'Bird of Paradise',
        image: '/images/bird-of-paradise.jpg',
        cost: 78.25,
      },
      {
        name: 'Rubber Plant',
        image: '/images/rubber-plant.jpg',
        cost: 39.99,
      },
      {
        name: 'Banana Plant',
        image: '/images/banana-plant.jpg',
        cost: 54.5,
      },
      {
        name: 'Boston Fern',
        image: '/images/boston-fern.jpg',
        cost: 26.4,
      },
    ],
  },
  {
    category: 'Flowering and Herbs',
    plants: [
      {
        name: 'Peace Lily',
        image: '/images/peace-lily.jpg',
        cost: 34.0,
      },
      {
        name: 'Orchid',
        image: '/images/orchid.jpg',
        cost: 48.75,
      },
      {
        name: 'Hibiscus',
        image: '/images/hibiscus.jpg',
        cost: 32.2,
      },
      {
        name: 'Gardenia',
        image: '/images/gardenia.jpg',
        cost: 41.6,
      },
      {
        name: 'Lavender',
        image: '/images/lavender.jpg',
        cost: 18.5,
      },
      {
        name: 'Rosemary',
        image: '/images/rosemary.jpg',
        cost: 9.99,
      },
    ],
  },
];

const ProductList = ({ onHomeClick: onHomeClickProp }) => {
  // The catalogue and the shopping cart are two views of the same screen.
  const [showCart, setShowCart] = useState(false);
  // Remembers which plants were already added so their button can be disabled.
  const [addedToCart, setAddedToCart] = useState({});

  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  // The brand logo in the navigation bar takes the shopper home.
  const handleParadiseNurseyClick = () => {
    setShowCart(false);
    if (onHomeClickProp) {
      onHomeClickProp();
    }
  };

  const handleHomeClick = () => {
    handleParadiseNurseyClick();
  };

  const handlePlantsClick = () => {
    setShowCart(false);
  };

  const handleCartClick = () => {
    setShowCart(true);
  };

  const handleContinueShopping = () => {
    setShowCart(false);
  };

  const handleAddToCart = (product) => {
    dispatch(addItem(product));
    setAddedToCart((prev) => ({ ...prev, [product.name]: true }));
  };

  // Total number of plants sitting in the cart.
  const calculateTotalQuantity = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <div className="product-list-container">
      {/* The navigation bar sits outside the switch below, so it is visible
          on both the product listing page and the shopping cart page. */}
      <header className="navbar">
        <div className="navbar-logo" onClick={handleHomeClick}>
          <span aria-hidden="true">🌿</span> Paradise Nursery
        </div>

        <nav className="navbar-links" aria-label="Main navigation">
          <button type="button" className="navbar-link" onClick={handleHomeClick}>
            Home
          </button>
          <button type="button" className="navbar-link" onClick={handlePlantsClick}>
            Plants
          </button>
          <button type="button" className="navbar-link" onClick={handleCartClick}>
            Cart
            <span
              className="cart_quantity_count"
              id="cart_quantity_count"
              aria-label={`${calculateTotalQuantity()} items in cart`}
            >
              {calculateTotalQuantity()}
            </span>
          </button>
        </nav>
      </header>

      {!showCart ? (
        <div className="product-catalog">
          {plantsArray.map((category) => (
            <section className="category-section" key={category.category}>
              <h2 className="category-title">{category.category}</h2>

              <div className="product-list">
                {category.plants.map((plant) => (
                  <article className="product-item" key={plant.name}>
                    <img
                      src={plant.image}
                      alt={plant.name}
                      className="product-image"
                    />
                    <h3 className="product-name">{plant.name}</h3>
                    <p className="product-cost">${plant.cost}</p>
                    <button
                      type="button"
                      className="add-to-cart-button"
                      disabled={addedToCart[plant.name]}
                      onClick={() => handleAddToCart(plant)}
                    >
                      {addedToCart[plant.name] ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
};

export default ProductList;
