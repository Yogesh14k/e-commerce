import React from "react";
import { useDispatch, useSelector } from "react-redux";
import NavBar from "../components/NavBar";
import PageTitle from "../components/PageTitle";
import Footer from "../components/Footer";
import CartItem from "./CartItem";
import { clearCart } from "../features/cart/cartSlice";
import { Trash2 } from "lucide-react";

const Cart = () => {
  const dispatch = useDispatch();
  const { success, loading, error, message, cartItems } = useSelector(
    (state) => state.cart,
  );
  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  const tax = subtotal * 0.18;
  const shippingCharges = cartItems.length === 0 ? 0 : subtotal > 500 ? 0 : 50;
  const total = subtotal + tax + shippingCharges;
  return (
    <>
      <NavBar />
      <PageTitle title="Your Cart" />
      <main className="pt-20 pb-10 min-h-screen">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-2xl font-bold text-slate-800 mb-6 flex justify-between items-center">
                  Your Cart
                  <button
                    onClick={() => dispatch(clearCart())}
                    className="text-red-500 hover:text-red-700 transition-colors flex items-center"
                  >
                    <Trash2 /> Clear Cart
                  </button>
                </h2>
                <div className="space-y-4">
                  {cartItems.length === 0 ? (
                    <div className="text-center py-12">
                      <p className="text-gray-500">Your cart is empty</p>
                    </div>
                  ) : (
                    cartItems.map((item) => (
                      <CartItem item={item} key={item.product} />
                    ))
                  )}
                </div>
              </div>
            </div>
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
                <h2 className="text-2xl font-bold text-slate-800 mb-6">
                  Order Summary
                </h2>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-bold">
                      &#8377; {subtotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Shipping</span>
                    <span className="font-bold">
                      &#8377; {shippingCharges.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tax 18%</span>
                    <span className="font-bold">&#8377; {tax.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-gray-200 pt-4">
                    <div className="flex justify-between">
                      <span className="text-xl font-bold text-gray-800">
                        Total
                      </span>
                      <span className="text-xl font-bold text-amber-600">
                        &#8377; {total.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Cart;
