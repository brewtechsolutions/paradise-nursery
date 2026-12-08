import { createSlice } from '@reduxjs/toolkit';

// Two plants are already in the cart so the shopping cart page has something
// to show on a first visit.
const initialState = {
  items: [
    {
      name: 'Monstera Deliciosa',
      cost: 45.0,
      image: '/images/monstera.jpg',
      quantity: 1,
    },
    {
      name: 'Aloe Vera',
      cost: 22.75,
      image: '/images/aloe-vera.jpg',
      quantity: 1,
    },
  ],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // Adds a plant to the cart. When the plant is already in the cart its
    // quantity is increased instead of adding a duplicate line.
    addItem: (state, action) => {
      const product = action.payload;
      const existingItem = state.items.find((item) => item.name === product.name);

      if (existingItem) {
        existingItem.quantity += 1;
        existingItem.cost = product.cost;
        existingItem.image = product.image;
      } else {
        state.items.push({
          name: product.name,
          cost: product.cost,
          image: product.image,
          quantity: 1,
        });
      }
    },

    // Removes a plant from the cart. The payload is the plant name.
    removeItem: (state, action) => {
      const itemName = action.payload;
      state.items = state.items.filter((item) => item.name !== itemName);
    },

    // Sets an explicit quantity for a plant. The payload is { name, quantity }.
    updateQuantity: (state, action) => {
      const { name, quantity } = action.payload;
      const existingItem = state.items.find((item) => item.name === name);

      if (existingItem) {
        existingItem.quantity = quantity;
      }
    },
  },
});

export const { addItem, removeItem, updateQuantity } = cartSlice.actions;

export const selectCartItems = (state) => state.cart.items;
export const selectCartItemCount = (state) =>
  state.cart.items.reduce((total, item) => total + item.quantity, 0);
export const selectCartTotal = (state) =>
  state.cart.items.reduce((total, item) => total + item.quantity * item.cost, 0);

export default cartSlice.reducer;
