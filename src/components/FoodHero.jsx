import React from "react";
import { motion } from "framer-motion";

const FoodHero = ({ image, name }) => {
  return (
    <motion.img
      src={image}
      alt={name}
      className="w-full h-[420px] object-cover rounded-2xl shadow-lg"
      initial={{ scale: 1.1, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.6 }}
    />
  );
};

export default FoodHero;