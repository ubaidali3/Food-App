import React from "react";
import { motion } from "framer-motion";

const Ingredients = ({ ingredients }) => {
  return (
    <div>
      <h1 className="font-bold text-2xl mb-4">🥗 Ingredients</h1>

      <ul className="grid grid-cols-2 gap-3">
        {ingredients.map((item, index) => (
          <motion.li
            key={index}
            className="bg-gray-100 p-3 rounded-lg"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ scale: 1.03 }}
          >
            ✅ {item}
          </motion.li>
        ))}
      </ul>
    </div>
  );
};

export default Ingredients;