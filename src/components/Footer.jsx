import React from "react";
import { FaUser, FaFacebook, FaInstagramSquare, FaWhatsappSquare, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-10">

      <div className="max-w-[1140px] mx-auto flex flex-col md:flex-row items-center gap-4 mb-10">
        <div className="flex items-center gap-2 w-full md:w-auto">
          <FaUser className="text-2xl" />
          <input 
            type="text" 
            placeholder="Enter your email" 
            className="p-3 rounded-md w-full md:w-[300px] text-black focus:outline-none"
          />
        </div>
        <button className="bg-black hover:bg-pink-500 hover:text-white text-pink-400 px-6 py-3 rounded-md font-semibold transition-all duration-300">
          Subscribe
        </button>
      </div>

     
      <div className="max-w-[1140px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">
  
        <div>
          <h2 className="text-xl font-bold mb-4">The Food Website</h2>
          <p className="leading-relaxed">
            Our food website brings delicious flavors from around the world right to your screen.
            Explore a variety of cuisines, from fast food favorites to traditional homemade meals.
            Stay updated with the latest food trends, recipes, and restaurant guides.
            Join us and satisfy your cravings with just a click!
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-4">Available In</h2>
          <ul className="space-y-2">
            <li className="hover:underline cursor-pointer">USA</li>
            <li className="hover:underline cursor-pointer">UK</li>
            <li className="hover:underline cursor-pointer">Bangladesh</li>
            <li className="hover:underline cursor-pointer">China</li>
            <li className="hover:underline cursor-pointer">Palestine</li>
          </ul>
        </div>


        <div>
          <h2 className="text-xl font-bold mb-4">Food Categories</h2>
          <ul className="space-y-2">
            <li className="hover:underline cursor-pointer">Best Food</li>
            <li className="hover:underline cursor-pointer">Fast Food</li>
            <li className="hover:underline cursor-pointer">Restaurant Food at Home</li>
            <li className="hover:underline cursor-pointer">Pakistani Food</li>
            <li className="hover:underline cursor-pointer">Chinese Food</li>
          </ul>
        </div>

       
        <div>
          <h2 className="text-xl font-bold mb-4">Follow Us</h2>
          <div className="flex space-x-6 text-3xl">
            <a href="#" className="hover:text-blue-300"><FaFacebook /></a>
            <a href="#" className="hover:text-pink-400"><FaInstagramSquare /></a>
            <a href="#" className="hover:text-green-400"><FaWhatsappSquare /></a>
            <a href="#" className="hover:text-blue-200"><FaLinkedin /></a>
          </div>
        </div>
      </div>

      <hr className="my-8 border-gray-400" />


      <p className="text-center text-xs text-gray-200 ">&copy; 2025 Design By Sneara. All rights reserved.</p>
    </div>
  );
}

export default Footer;
