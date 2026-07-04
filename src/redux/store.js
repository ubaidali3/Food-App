import { configureStore } from "@reduxjs/toolkit";
import foodSlies from "./foodSlies";
import addFoodReducer from "./AddtoCar";

export const store = configureStore({
  reducer: {
    food: foodSlies,
    addFood: addFoodReducer,
  },
});