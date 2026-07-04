import React from "react";
import {
  House,
  Compass,
  Tag,
  ShoppingCart,
  Heart,
  MapPin,
  CreditCard,
  HelpCircle,
  LogOut,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { showCart } from "../redux/AddtoCar";

const Sidebar = ({open,setOpen}) => {
  const dispatch = useDispatch();

  // Redux state
  const isCartVisible = useSelector(
    (state) => state.addFood.showcart
  );

 

  return (
    <div>
      <div   className={`fixed top-16 left-0
  h-[calc(100vh-64px)]
  w-56
  bg-white
  shadow-xl
  transition-all
  duration-300
  z-40
  ${
    open
      ? "translate-x-0"
      : "-translate-x-full"
  }`}>
   <button
  className="absolute top-3 right-3 btn btn-sm"
  onClick={() => setOpen(false)}
>
  ✕
</button>
        <ul className="space-y-2 p-5">

          <li>
            <a
              href="#home"
              className="flex items-center gap-4 p-3 rounded-lg hover:bg-orange-100 hover:text-orange-500 transition"
            >
              <House size={18} />
              <span>Home</span>
            </a>
          </li>

          <li>
            <a
              href="#explore"
              className="flex items-center gap-4 p-3 rounded-lg hover:bg-orange-100 hover:text-orange-500 transition"
            >
              <Compass size={18} />
              <span>Explore</span>
            </a>
          </li>

          <li>
            <a
              href="#offer"
              className="flex items-center gap-4 p-3 rounded-lg hover:bg-orange-100 hover:text-orange-500 transition"
            >
              <Tag size={18} />
              <span>Offers</span>
            </a>
          </li>

          <li>
            <button
              onClick={() => dispatch(showCart())}
              className="flex items-center gap-4 p-3 rounded-lg hover:bg-orange-100 hover:text-orange-500 transition w-full text-left"
            >
              <ShoppingCart size={18} />
              <span>Orders</span>
            </button>
          </li>

          <li>
            <a
              href="#favorites"
              className="flex items-center gap-4 p-3 rounded-lg hover:bg-orange-100 hover:text-orange-500 transition"
            >
              <Heart size={18} />
              <span>Favorites</span>
            </a>
          </li>

          <li>
            <a
              href="#address"
              className="flex items-center gap-4 p-3 rounded-lg hover:bg-orange-100 hover:text-orange-500 transition"
            >
              <MapPin size={18} />
              <span>Address</span>
            </a>
          </li>

          <li>
            <a
              href="#payment"
              className="flex items-center gap-4 p-3 rounded-lg hover:bg-orange-100 hover:text-orange-500 transition"
            >
              <CreditCard size={18} />
              <span>Payment</span>
            </a>
          </li>

          <li>
            <a
              href="#help"
              className="flex items-center gap-4 p-3 rounded-lg hover:bg-orange-100 hover:text-orange-500 transition"
            >
              <HelpCircle size={18} />
              <span>Help</span>
            </a>
          </li>

          <li>
            <a
              href="#logout"
              className="flex items-center gap-4 p-3 rounded-lg hover:bg-orange-100 hover:text-orange-500 transition text-red-500"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </a>
          </li>

        </ul>
      </div>
    </div>
  );
};

export default Sidebar;