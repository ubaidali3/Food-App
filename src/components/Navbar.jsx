import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { showCart } from "../redux/AddtoCar";
import { Menu } from "lucide-react";

const Navbar = ({open,setOpen,setInput,input}) => {
  const popup=useSelector(state=>state.addFood.showcart)
  let foodItems = useSelector((state) => state.addFood.addFood);
  const dispatch=useDispatch()


  
 
   const handleEvent=(e)=>{
    setInput(e.target.value)
   }
  
  return (
    <div className="navbar bg-base-100 shadow-md px-6 fixed top-0 left-0 right-0 z-50">


      {/* Left - Logo */}
      <div className="navbar-start">
        
      <button
  className="btn btn-ghost"
  onClick={() => setOpen(!open)}
>
  <Menu size={28} />
</button>
        <a className="text-2xl font-bold text-orange-500">
          🍔 FastFood
        </a>
      </div>

      {/* Center - Search */}
      <div className="flex">
  <input
    type="text"
    placeholder="Search food..."
    className="input input-bordered w-64 sm:w-80 md:w-96 lg:w-125 xl:w-162"
    value={input}
    onChange={handleEvent}
  />
</div>

      {/* Right - Profile */}
      <div className="navbar-end">
        <div className="dropdown dropdown-end">
         
          <button className="btn btn-ghost btn-circle">
      <div className="indicator">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /> </svg>
        <span className="badge badge-xs bg-orange-500 indicator-item"></span>
      </div>
    </button>
    <button className="btn btn-ghost btn-circle" onClick={()=>dispatch(showCart())}>
  <div className="indicator">

    {/* Cart Icon (same SVG style like bell) */}
    <svg
      xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none"  viewBox="0 0 24 24"  stroke="currentColor" > <path
      strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 7h11L17 13M9 21h.01M15 21h.01"/>
   
    </svg>

    {/* Badge */}
   {foodItems.length>0&&(
     <span className="badge badge-xs bg-orange-500 indicator-item">
     {foodItems.length}
   </span>
   )}

  </div>
</button>

          
        </div>
      </div>

    </div>
  );
};

export default Navbar;