import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  showcart: false,
  addFood: [],
};

export const AddFood = createSlice({
  name: "Cart",
  initialState,
  reducers: {
    showCart: (state) => {
      state.showcart = true;
    },

    CloseCart: (state) => {
      state.showcart = false;
    },

    addtofood: (state, action) => {
      const existing = state.addFood.find(
        (item) => item.id === action.payload.id
      );

      if (existing) {
        existing.quantity += 1;
      } else {
        state.addFood.push({
          ...action.payload,
          price: action.payload.id * 120, // Fake price
          quantity: 1,
        });
      }

      state.showcart = true;
    },

    Increment: (state, action) => {
      const item = state.addFood.find(
        (food) => food.id === action.payload
      );

      if (item) {
        item.quantity += 1;
      }
    },

    Decrement: (state, action) => {
      const item = state.addFood.find(
        (food) => food.id === action.payload
      );

      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
    },

    // RemoveItem: (state, action) => {
    //   state.addFood = state.addFood.filter(
    //     (item) => item.id !== action.payload
    //   );
    // },

    RemoveItems:(state,action)=>{
      state.addFood=state.addFood.filter((item)=>item.id!==action.payload)
    }
  },
});

export const {
  showCart,
  CloseCart,
  addtofood,
  Increment,
  Decrement,
  RemoveItems
 
} = AddFood.actions;

export default AddFood.reducer;