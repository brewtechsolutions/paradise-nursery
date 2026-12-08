import { useDispatch } from 'react-redux';
import { addItem } from '../features/cart/CartSlice.jsx';

export const products = [
  {
    id: 1,
    name: 'Monstera Deliciosa',
    price: 45.0,
    category: 'Tropical',
    image: '/images/monstera.jpg',
    description: 'A statement plant with iconic split leaves.',
  },
  {
    id: 2,
    name: 'Snake Plant',
    price: 28.5,
    category: 'Succulent',
    image: '/images/snake-plant.jpg',
    description: 'Near-indestructible and perfect for dark corners.',
  },
  {
    id: 3,
    name: 'Fiddle Leaf Fig',
    price: 62.0,
    category: 'Tropical',
    image: '/images/fiddle-leaf-fig.jpg',
    description: 'Broad, violin-shaped leaves on a tall stem.',
  },
  {
    id: 4,
    name: 'Peace Lily',
    price: 34.0,
    category: 'Flowering',
    image: '/images/peace-lily.jpg',
    description: 'Glossy foliage with elegant white blooms.',
  },
  {
    id: 5,
    name: 'Aloe Vera',
    price: 22.75,
    category: 'Succulent',
    image: '/images/aloe-vera.jpg',
    description: 'A soothing succulent that stores water in its leaves.',
  },
  {
    id: 6,
    name: 'Bird of Paradise',
    price: 78.25,
    category: 'Tropical',
    image: '/images/bird-of-paradise.jpg',
    description: 'Large banana-like leaves for bright rooms.',
  },
  {
    id: 7,
    name: 'Rubber Plant',
    price: 39.99,
    category: 'Tropical',
    image: '/images/rubber-plant.jpg',
    description: 'Deep green leaves with a burgundy new growth.',
  },
  {
    id: 8,
    name: 'Lavender',
    price: 18.5,
    category: 'Herb',
    image: '/images/lavender.jpg',
    description: 'Fragrant purple spikes loved by bees.',
  },
  {
    id: 9,
    name: 'Boston Fern',
    price: 26.4,
    category: 'Fern',
    image: '/images/boston-fern.jpg',
    description: 'Soft, feathery fronds that love humidity.',
  },
  {
    id: 10,
    name: 'Jade Plant',
    price: 19.99,
    category: 'Succulent',
    image: '/images/jade-plant.jpg',
    description: 'A resilient little tree of thick, glossy leaves.',
  },
];

const formatPrice = (price) => `$${price.toFixed(2)}`;

export default function ProductList() {
  const dispatch = useDispatch();

  const handleAddToCart = (product) => {
    dispatch(addItem(product));
  };

  return (
    <section className="page products-page">
      <h1 className="page-title">Our Plants</h1>
      <p className="page-subtitle">
        Ten hand-picked varieties, each grown and packed in our own greenhouse.
      </p>

      <div className="product-grid">
        {products.map((product) => (
          <article className="product-card" key={product.id}>
            <div className="product-image-wrap">
              <img
                src={product.image}
                alt={product.name}
                className="product-image"
                width="400"
                height="300"
              />
              <span className="product-category">{product.category}</span>
            </div>

            <div className="product-body">
              <h2 className="product-name">{product.name}</h2>
              <p className="product-description">{product.description}</p>
              <p className="product-price">{formatPrice(product.price)}</p>

              <button
                type="button"
                className="btn btn-primary add-to-cart"
                onClick={() => handleAddToCart(product)}
                aria-label={`Add ${product.name} to cart`}
              >
                Add to Cart
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
