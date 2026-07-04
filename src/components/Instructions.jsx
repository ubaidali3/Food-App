import React from "react";
import { motion } from "framer-motion";

const Instructions = ({ instructions }) => {
  return (
    <div>
      <h1 className="font-bold text-2xl mb-4">👨‍🍳 Instructions</h1>

      <ol className="space-y-3 list-decimal ml-6">
        {instructions.map((item, index) => (
          <motion.li
            key={index}
            className="text-gray-700"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            {item}
          </motion.li>
        ))}
      </ol>
    </div>
  );
};

export default Instructions;

