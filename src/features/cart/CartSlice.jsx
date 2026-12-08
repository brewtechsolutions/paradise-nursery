import { createSlice } from '@reduxjs/toolkit';

// The cart starts with two plants already in the basket so the cart page has
// something to render on a first visit.
const initialState = {
  items: [
    {
      id: 1,
      name: 'Monstera Deliciosa',
      price: 45.0,
      quantity: 1,
      image: '/images/monstera.jpg',
      category: 'Tropical',
    },
    {
      id: 6,
      name: 'Aloe Vera',
      price: 22.75,
      quantity: 1,
      image: '/images/aloe-vera.jpg',
      category: 'Succulent',
    },
  ],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // Adds a product to the cart. If the product is already in the cart its
    // quantity is increased by one instead of adding a duplicate line.
    addItem: (state, action) => {
      const payload = action.payload || {};
      const id = payload.id;
      const existing = state.items.find((item) => item.id === id);

      if (existing) {
        existing.quantity += 1;
        // Keep the rest of the product details fresh (price/name may change).
        existing.price = payload.price !== undefined ? payload.price : existing.price;
        existing.name = payload.name !== undefined ? payload.name : existing.name;
        existing.image = payload.image !== undefined ? payload.image : existing.image;
        existing.category =
          payload.category !== undefined ? payload.category : existing.category;
      } else {
        state.items.push({
          id,
          name: payload.name,
          price: payload.price,
          quantity: payload.quantity !== undefined ? payload.quantity : 1,
          image: payload.image,
          category: payload.category,
        });
      }
    },

    // Removes a product line from the cart entirely.
    removeItem: (state, action) => {
      const payload = action.payload || {};
      const id = payload.id !== undefined ? payload.id : payload;
      state.items = state.items.filter((item) => item.id !== id);
    },

    // Sets an explicit quantity for a product that is already in the cart.
    updateQuantity: (state, action) => {
      const payload = action.payload || {};
      const id = payload.id !== undefined ? payload.id : payload;
      const quantity = Number(payload.quantity);
      const existing = state.items.find((item) => item.id === id);

      if (existing && !Number.isNaN(quantity)) {
        if (quantity <= 0) {
          state.items = state.items.filter((item) => item.id !== id);
        } else {
          existing.quantity = quantity;
        }
      }
    },
  },
});

export const { addItem, removeItem, updateQuantity } = cartSlice.actions;

export const selectCartItems = (state) => state.cart.items;
export const selectCartItemCount = (state) =>
  state.cart.items.reduce((total, item) => total + item.quantity, 0);
export const selectCartTotal = (state) =>
  state.cart.items.reduce((total, item) => total + item.price * item.quantity, 0);

export default cartSlice.reducer;
