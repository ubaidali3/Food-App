import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { CloseCart, Decrement, Increment, RemoveItems } from "../redux/AddtoCar";

const Cart = () => {
  let popup = useSelector((state) => state.addFood.showcart);
  let foodItems = useSelector((state) => state.addFood.addFood);
  let PRICE = useSelector((state) => state.addFood.price);
 
  const dispatch = useDispatch();
  if (!popup) return null;

  const totalPrice = foodItems.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0)

  return (
    <div  className="fixed inset-0 bg-black/70 z-50 ">
      <div className="absolute right-0 top-0 h-full w-100 shadow-2xl p-5 overflow-y-auto bg-white">
        <div className="flex justify-between items-center border-b pb-3">
          <h1 className="text-xl font-bold">🛒 Add Yours Prodcuts</h1>

          <button
            className="btn btn-sm btn-error btn-circle"
            onClick={() => dispatch(CloseCart())}
          >
            X
          </button>
        </div>

        <div className="flex flex-col  overflow-y-auto p-4 space-y-4">
         {foodItems.map((item)=>{
         
          return(
            <div
            key={item.id}
            className="flex gap-4 p-3 rounded-xl border shadow-sm hover:shadow-md transition"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-24 h-24 object-cover rounded-lg"
            />
            <div className="flex flex-col gap-5 flex-1">
              <h1 className="text-lg ml-5 font-bold">{item.name}</h1>
              <div className="flex justify-between items-center">
                <span className="font-bold text-orange-500">
                <span>Rs. {item.price * item.quantity}</span>
                </span>

              <div className="flex gap-2 items-center">
              <button className="btn btn-sm" onClick={()=>dispatch(Decrement(item.id))}>-</button>
                <span>{item.quantity}</span>
                <button className="btn btn-sm" onClick={()=>dispatch(Increment(item.id))}>+</button>
              </div>

                <button className="btn btn-sm btn-outline btn-error" onClick={()=>dispatch(RemoveItems(item.id))}>
                  Remove
                </button>
              </div>
            </div>
          </div>
          )
         })}
        </div>
        {foodItems.length>0&&(
          <div className="border-t p-5 space-y-4">


<div className="flex justify-between font-semibold text-lg">
              <span>Total Items</span>
              <span>{foodItems.length}</span>
            </div>

            <div className="flex justify-between font-semibold text-lg">
    <span>Total Price</span>
    <span className="text-orange-500">
      Rs. {totalPrice}
    </span>
  </div>


            <button className="btn btn-warning w-full text-white">
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
