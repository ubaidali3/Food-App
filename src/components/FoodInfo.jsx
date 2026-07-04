import React from "react";
import { motion } from "framer-motion";

const FoodInfo = ({ data }) => {
  return (
    <motion.div
      className="flex gap-5 flex-wrap"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
    >
      <span className="bg-orange-100 px-4 py-2 rounded-full text-orange-500">
        🍽️ {data.cuisine}
      </span>

      <span className="bg-green-100 px-4 py-2 rounded-full text-green-500">
        ⭐ {data.rating}
      </span>

      <span className="bg-blue-100 px-4 py-2 rounded-full text-blue-500">
        ⏱️ {data.cookTimeMinutes} min
      </span>

      <span className="bg-red-100 px-4 py-2 rounded-full text-red-500">
        🔥 {data.caloriesPerServing} cal
      </span>
    </motion.div>
  );
};

export default FoodInfo;