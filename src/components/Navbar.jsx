import React, { useState } from "react";
import { IoReorderThreeSharp } from "react-icons/io5";
import { IoSearch, IoCart } from "react-icons/io5";
import { CiDeliveryTruck } from "react-icons/ci";
import { MdFavoriteBorder, MdOutlineClose } from "react-icons/md";
import { FaWallet, FaUserFriends } from "react-icons/fa";
import { IoMdHelp } from "react-icons/io";
import { AiFillTag } from "react-icons/ai";
import { BsFillSaveFill } from "react-icons/bs";

function Navbar() {
  const [nav, setNav] = useState("");

  return (
    <div className="shadow-md relative">
    
      <div className="max-w-[1120px] mx-auto flex justify-between items-center p-4">
        <div className="flex items-center">
          <div className="cursor-pointer gap-2">
            <IoReorderThreeSharp size={30} onClick={() => setNav(!nav)} />
          </div>
        </div>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl cursor-pointer mx-1">
          Best<span className="font-bold text-pink-500">Food.</span>
        </h1>
        <div className="bg-gray-200 rounded-full flex items-center gap-2 px-2 w-[200px] sm:w-[400px] lg:w-[500px]">
          <IoSearch size={18} />
          <input
            type="text"
            placeholder="Enter Your Food"
            className="bg-transparent p-2 focus:outline-none w-full"
          />
        </div>
        <div>
          <button className="bg-black text-white hidden md:flex items-center py-2 gap-2 justify-center rounded-xl w-[100px]">
            <IoCart size={18} />
            <span>Cart</span>
          </button>
        </div>
      </div>

      {nav && (
        <div
          className="fixed inset-0 bg-black opacity-50 z-10"
          onClick={() => setNav("")}
        ></div>
      )}

   
      <div
        className={
          nav
            ? "fixed top-0 left-0 w-[300px] h-screen bg-white z-20 duration-300"
            : "fixed top-0 left-[-100%] w-[300px] h-screen bg-white z-20 duration-300"
        }
      >
        <MdOutlineClose
          onClick={() => setNav(!nav)}
          size={30}
          className="absolute right-4 top-4 cursor-pointer"
        />
        <h2 className="text-2xl p-4 text-center">
          Best<span className="font-bold text-pink-500">Food.</span>
        </h2>
        <nav>
          <ul className="flex flex-col p-4 text-gray-800">
            <li className="text py-2 flex">
              <CiDeliveryTruck size={25} className="mr-4" />
              Orders
            </li>
            <li className="text py-2 flex">
              <MdFavoriteBorder size={25} className="mr-4" />
              Favorites
            </li>
            <li className="text py-2 flex">
              <FaWallet size={25} className="mr-4" />
              Wallet
            </li>
            <li className="text py-2 flex">
              <IoMdHelp size={25} className="mr-4" />
              Help
            </li>
            <li className="text py-2 flex">
              <AiFillTag size={25} className="mr-4" />
              Promotion
            </li>
            <li className="text py-2 flex">
              <BsFillSaveFill size={25} className="mr-4" />
              Best Ones
            </li>
            <li className="text py-2 flex">
              <FaUserFriends size={25} className="mr-4" />
              Invite Friends
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}

export default Navbar;
