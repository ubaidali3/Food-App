import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Hero from "./components/Hero";
import FoodCard from "./components/FoodCard";
import FoodDetails from "./components/FoodDetails";
import Cart from "./pages/Cart";

const App = () => {
  const [open, setOpen] = useState(true);
  const [input,setInput]=useState('')
  console.log(input)

  return (
    <BrowserRouter>
      <Navbar open={open} setOpen={setOpen} input={input} setInput={setInput} />

      <div className="pt-16 flex">

        <Sidebar open={open} setOpen={setOpen} />

        <div
          className={`flex-1 transition-all duration-300 ${
            open ? "ml-56" : "ml-0"
          }`}
        >
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Hero />
                  <FoodCard input={input}/>
                </>
              }
            />

            <Route
              path="/FoodDetails/:id"
              element={<FoodDetails />}
            />
          </Routes>
        </div>

      </div>

      <Cart />
    </BrowserRouter>
  );
};

export default App;