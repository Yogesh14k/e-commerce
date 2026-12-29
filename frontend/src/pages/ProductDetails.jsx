import React, { useEffect, useState } from "react";
import PageTitle from "../components/PageTitle";
import Footer from "../components/Footer";
import Navbar from "../components/NavBar";
import Rating from "../components/Rating";
import {
  PackageCheck,
  ShoppingCart,
  Minus,
  Plus,
  PackageX,
  MessageSquare,
  Calendar1Icon,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import {
  getProductDetails,
  removeErrors,
} from "../features/products/productSlice";
import toast from "react-hot-toast";
import { calculateDiscount, formatDate } from "../utils/formatter";
import { addToCartItem, removeMessage } from "../features/cart/cartSlice";

const ProductDetails = () => {
  const { loading, error, product } = useSelector((state) => state.product);
  const {
    loading: cartLoading,
    error: cartError,
    cart,
    success,
    message,
  } = useSelector((state) => state.cart);
  const [quantity, setQuantity] = useState(1);
  const { id } = useParams();
  const [userRating, setUserRating] = useState(0);
  const dispatch = useDispatch();

  useEffect(() => {
    if (id) {
      dispatch(getProductDetails(id));
    }
  }, [dispatch, id]);

  useEffect(() => {
    if (error) {
      toast.error(error.message);
      dispatch(removeErrors());
    }
  }, [dispatch, error]);

  useEffect(() => {
    if (success) {
      toast.success(message, {
        position: "top-center",
        autoClose: 3000,
      });
      dispatch(removeMessage());
    }
  }, [dispatch, success, message]);

  const decreaseQuantity = () => {
    if (quantity <= 1) {
      toast.error("Quantity cannot be less than 1", {
        position: "top-center",
        autoClose: 3000,
      });
      dispatch(removeErrors());
      return;
    }
    setQuantity(quantity - 1);
  };

  const increaseQuantity = () => {
    if (product?.stock <= quantity) {
      toast.error("Cannot  be exceeded the stock", {
        position: "top-center",
        autoClose: 3000,
      });
      dispatch(removeErrors());
      return;
    }
    setQuantity(quantity + 1);
  };

  const addToCartHandler = () => {
    dispatch(addToCartItem({ id, quantity }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <PageTitle title={`${product?.name} | Details`} />
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        {/* Product Section */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white p-8">
          {/* Image Gallery */}
          <div>
            <div className="aspect-square overflow-hidden rounded-xl">
              <img
                src={product?.image?.[0]?.url}
                alt={product?.name}
                className="w-full h-full object-cover transition-transform hover:scale-105 duration-700"
                title={product?.name}
              />
            </div>
          </div>
          {/* Product Info */}
          <div className="flex flex-col">
            <h3 className="text-3xl font-semibold text-gray-900 mb-2">
              {product?.name}
            </h3>
            <div className="flex items-center gap-4 mb-4">
              <Rating value={product?.ratings} disabled={true} />
              <span className="text-sm text-gray-500 font-medium">
                {product?.noOfReviews} Verified Reviews
              </span>
            </div>
            <div className="mb-6 flex items-baseline gap-3">
              <span className="text-4xl font-semibold text-amber-600">
                &#8377; {product?.price}
              </span>
              <span className="text-lg text-gray-400 line-through">
                &#8377; {product?.mrp}
              </span>
              <span className="text-sm font-bold text-green-600 bg-green-50 px-2 py-1 rounded">
                {calculateDiscount(product?.price, product?.mrp)}% OFF
              </span>
            </div>
            <p className="text-gray-600 loading-relaxed text-lg mb-8">
              {product?.description}
            </p>
            <div className="border-t border-gray-100 pt-8 mb-8">
              <div className="flex items-center gap-2 mb-6">
                {product?.stock > 1 ? (
                  <>
                    {" "}
                    <PackageCheck className="text-green-600 w-5 h-5" />
                    <span className="font-semibold text-green-700 text-sm">
                      IN STOCK ({product?.stock} AVAILABLE)
                    </span>
                    ,
                  </>
                ) : (
                  <>
                    {" "}
                    <PackageX className="text-red-600 w-5 h-5" />
                    <span className="font-semibold text-red-700 text-sm">
                      OUT OF STOCK
                    </span>
                  </>
                )}
              </div>
              {product?.stock > 0 && (
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex items-center border-2 border-gray-100 rounded-xl bg-white overflow-hidden">
                    <button
                      onClick={decreaseQuantity}
                      className="p-4 hover:bg-gray-50 hover:text-amber-600 transition-colors"
                    >
                      <Minus size={18} />
                    </button>
                    <span className="w-10 text-center font-bold text-gray-800">
                      {quantity}
                    </span>
                    <button
                      onClick={increaseQuantity}
                      className="p-4 hover:bg-gray-50 hover:text-amber-600 transition-colors"
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                  <button
                    disabled={cartLoading}
                    onClick={addToCartHandler}
                    className={`flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-xl flex items-center justify-center gap-3 transition-all shadow-xl shadow-blue-100 active:scale-95 ${cartLoading ? "opacity-50 cursor-not-allowed" : ""}`}
                  >
                    {cartLoading ? (
                      "Adding..."
                    ) : (
                      <>
                        <ShoppingCart />
                        Add to Cart
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
            {/* Review form */}
            <form className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
              <h3 className="text-md font-bold mb-4 flex items-center gap-2 text-slate-800 uppercase tracking-tight">
                {" "}
                <MessageSquare size={18} className="text-amber-500" />
                Share your Feedback
              </h3>
              <div className="mb-4">
                <Rating
                  value={0}
                  disabled={false}
                  onRatingChange={(r) => setUserRating(r)}
                />
              </div>
            </form>
            <textarea
              placeholder="How was the product quality and delivery?"
              className="w-full p-4 rounded-xl border-2 border-white focus:border-amber-400 focus:ring-8 outline-none min-h-24 text-sm bg-white shadow-sm transition-all"
            ></textarea>
            <button className="mt-4 w-full bg-slate-900 text-white py-3 rounded-xl font-bold hover:bg-black transition-all shadow-lg shadow-slate-200">
              Post Review
            </button>{" "}
          </div>
        </div>
        {/* Customer Review Section */}
        <section className="mt-20">
          <div className="mb-10">
            <h3 className="text-2xl font-bold text-gray-900 border-l-4 border-amber-500 pl-4">
              Customer Stories
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {product?.reviews?.map((rev, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:border-amber-200 transition-colors group"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full overflow-hidden ring-4 ring-gray-50 group-hover:ring-amber-50 transition-all">
                      {" "}
                      <img
                        src={rev?.avatar}
                        alt={rev?.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-lg">
                        {rev?.name}
                      </h4>
                      <div className="mt-4">
                        <Rating value={rev?.rating} />
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-gray-400 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100">
                    {" "}
                    <Calendar1Icon size={12} />
                    {formatDate(rev?.createdAt)}
                  </div>
                </div>
                <p className="text-gray-600 font-medium leading-relaxed italic">
                  "{rev?.comment}"
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ProductDetails;
