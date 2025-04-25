import React from "react";
import { motion } from "framer-motion"; 
import logos from "../assets/logos.jpg";

function App() {
  return (
    <div className="max-w-[1140px] mx-auto p-4">
      <div className="relative max-h-[500px] rounded-2xl overflow-hidden shadow-lg">
        {/* Background image */}
        <img
          src={logos}
          alt="Delicious foods"
          className="w-full h-full max-h-[500px] object-cover"
        />

        {/* Overlay content with animation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="absolute top-0 left-0 w-full h-full bg-black/50 text-gray-200 flex flex-col justify-center items-start p-4 sm:p-8"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold">
            The <span className="text-pink-500">Best</span>
          </h1>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-pink-500">
            Foods <span className="text-white">Here!</span>
          </h1>
          
        </motion.div>
      </div>
    </div>
  );
}

export default App;
