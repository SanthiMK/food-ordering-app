import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
  },
  reducers: {
    addItem: (state, action) => {
      //Mutating the state directly because immer library is used internally by redux toolkit
      state.items.push(action.payload);
    },
    removeItem: (state, action) => {
      state.items = state.items.filter(
        (item) => item?.card?.info?.id !== action.payload?.card?.info?.id
      );
    },
    // original state = { items: [item1, item2, item3] }
    clearCart: (state) => {
      state.items.length = 0;// state = [];
      // else return {items: []}; this will make state empty;
      // if we do state = [] it will not work because we are not mutating the original state object rather we are assigning new object to state variable(means we are just changing the reference of local variable) which is not allowed.
    },
  },
});

export const { addItem, removeItem, clearCart } = cartSlice.actions;

export default cartSlice.reducer;
