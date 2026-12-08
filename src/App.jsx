import { useState } from 'react';
import ProductList from './components/ProductList.jsx';
import AboutUs from './components/AboutUs.jsx';
import './App.css';

const App = () => {
  // The landing page owns this flag: it decides whether the shopper sees the
  // welcome screen or the plant catalogue.
  const [showProductList, setShowProductList] = useState(false);

  // Clicking "Get Started" reveals the product listing.
  const handleGetStartedClick = () => {
    setShowProductList(true);
  };

  // Used by the navigation bar to come back to the welcome screen.
  const handleHomeClick = () => {
    setShowProductList(false);
  };

  return (
    <div className="app">
      {showProductList ? (
        <ProductList onHomeClick={handleHomeClick} />
      ) : (
        <div className="landing-page">
          <div className="background-image-container">
            <h1 className="landing-title">Welcome to Paradise Nursery</h1>
            <p className="landing-tagline">
              Your indoor garden starts here &mdash; hand-picked houseplants,
              succulents and tropical foliage delivered with care.
            </p>
            <button
              type="button"
              className="get-started-button"
              onClick={handleGetStartedClick}
            >
              Get Started
            </button>
          </div>

          <AboutUs />
        </div>
      )}
    </div>
  );
};

export default App;
