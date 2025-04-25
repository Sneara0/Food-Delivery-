import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero"
import Category from "./components/Category";
import Food from "./components/Food";
import FoodCategory from "./components/FoodCategory";
import Footer from "./components/Footer";
function App (){
  return(
    <div>
<Navbar></Navbar>
<Hero></Hero>
<Category></Category>
<Food></Food>
<FoodCategory></FoodCategory>
<Footer></Footer>

    </div>
  )
}
export default App