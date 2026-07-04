import React from "react";
import { motion } from "framer-motion";

const FoodHeader = ({ name }) => {
  return (
    <motion.h1
      className="text-center text-3xl font-bold tracking-[5px]"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {name}
    </motion.h1>
  );
};

export default FoodHeader;