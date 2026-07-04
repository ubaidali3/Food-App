import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Foods = [
  {
    title: "HOT DEALS 🔥",
    offer: "50% OFF on your first order 🎉",
    code: "Use Code FIRST50",
    btn: "Order Now 🍔",
    img: "/img/burger-removebg-preview.png",
  },
  {
    title: "MEGA OFFER 🍕",
    offer: "Buy 1 Get 1 Free Pizza Deal",
    code: "Use Code PIZZA50",
    btn: "Grab Deal",
    img: "/img/buy_1-removebg-preview.png",
  },
  {
    title: "DRINKS DEAL 🥤",
    offer: "Free Drink on Combo Meals",
    code: "Use Code DRINKS",
    btn: "Order Drinks",
    img: "/img/combo_deal-removebg-preview.png",
  },
];

const Hero = ({open}) => {
  const [data, setData] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => (prev + 1) % Foods.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const item = Foods[data];

  return (
    <section
      id="home"
      className="relative w-full bg-orange-100 rounded-3xl overflow-hidden lg:h-[340px]"
    >
      
      <div className="flex flex-col-reverse lg:flex-row items-center justify-between px-5 md:px-8 lg:px-12 h-auto lg:h-[340px] py-8 lg:py-0">
        
        {/* LEFT */}
        <AnimatePresence mode="wait">
          <motion.div
            key={data}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            transition={{ duration: 0.5 }}
            className="w-full lg:w-1/2 text-center lg:text-left mt-6 lg:mt-0"
          >
            <p className="text-orange-500 tracking-[4px] uppercase font-semibold text-sm">
              {item.title}
            </p>

            <h1 className=" mt-3 text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
              {item.offer}
            </h1>

            <p className="mt-4 text-gray-600 text-base md:text-lg">
              {item.code}
            </p>

            <button className="mt-5 px-7 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold transition">
              {item.btn}
            </button>
          </motion.div>
        </AnimatePresence>

        {/* RIGHT */}
        <AnimatePresence mode="wait">
          <motion.div
            key={item.img}
            initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.8, rotate: 8 }}
            transition={{ duration: 0.5 }}
            className="flex justify-center w-full lg:w-1/2"
          >
            <img
              src={item.img}
              alt={item.title}
              className="w-64 sm:w-72 md:w-80 lg:w-[420px] object-contain"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* DOTS */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-3">
        {Foods.map((_, i) => (
          <button
            key={i}
            onClick={() => setData(i)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              data === i
                ? "bg-orange-500 scale-125"
                : "bg-gray-400 hover:bg-orange-300"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;