import { Minus, Plus, Trash, Trash2 } from "lucide-react";
import React, { useState } from "react";
import {
  addToCartItem,
  removeErrors,
  removeItemFromCart,
} from "../features/cart/cartSlice";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";

const CartItem = ({ item }) => {
  const dispatch = useDispatch();
  const [quantity, setQuantity] = useState(item.quantity);

  const decreaseQuantity = () => {
    if (item.quantity <= 1) {
      toast.error("Quantity cannot be less than 1", {
        position: "top-center",
        autoClose: 3000,
      });
      dispatch(removeErrors());
      return;
    }

    dispatch(
      addToCartItem({
        id: item.product,
        quantity: item.quantity - 1,
      }),
    );
  };

  const increaseQuantity = () => {
    if (item.stock <= item.quantity) {
      toast.error("Cannot exceeded available stock!", {
        position: "top-center",
        autoClose: 3000,
      });
      dispatch(removeErrors());
      return;
    }

    dispatch(
      addToCartItem({
        id: item.product,
        quantity: item.quantity + 1,
      }),
    );
  };

  return (
    <div
      className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 bg-gray-50"
      key={item._id}
    >
      <img
        src={item.image}
        alt={item.name}
        className="h-20 w-20 rounded-lg object-cover "
      />
      <div className="flex-1">
        <h3 className="font-bold text-slate-800">{item.name}</h3>
        <p className="text-sm text-gray-500 truncate max-w-\[200px\]">
          {item.description}
        </p>
        <p className="font-bold text-amber-600 mt-6">Rs. {item.price}</p>
        <p className="text-sm text-gray-500">
          &#8377;{item.price} x {item.quantity} = &#8377;{item.price} *
          {item.quantity}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={decreaseQuantity}
          className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-200 transition-colors "
        >
          <Minus />
        </button>
        <span className="w-8 text-center font-bold">{item.quantity}</span>
        <button
          onClick={increaseQuantity}
          className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-200 transition-colors "
        >
          <Plus />
        </button>
      </div>
      <button
        onClick={() => dispatch(removeItemFromCart(item.product))}
        className="text-red-500 hover:text-red-700 transition-colors"
      >
        <Trash2 />
      </button>
    </div>
  );
};

export default CartItem;
