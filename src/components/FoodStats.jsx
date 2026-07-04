import React from "react";
import { motion } from "framer-motion";

const FoodStats = ({ data }) => {
  const items = [
    { title: "Difficulty", value: data.difficulty },
    { title: "Servings", value: data.servings },
    { title: "Reviews", value: data.reviewCount },
  ];

  return (
    <div className="grid grid-cols-3 gap-6">
      {items.map((item, index) => (
        <motion.div
          key={index}
          className="bg-gray-100 p-5 text-center rounded-xl shadow"
          whileHover={{ scale: 1.05, y: -5 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.2 }}
        >
          <h2 className="font-bold text-lg">{item.title}</h2>
          <p>{item.value}</p>
        </motion.div>
      ))}
    </div>
  );
};

export default FoodStats;