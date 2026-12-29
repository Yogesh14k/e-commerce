import Order from "../models/orderModel.js";
import Product from "../models/productModel.js";
import HandleError from "../helper/handleError.js";

export const createNewOrder = async (req, res, next) => {
  const {
    shippingAddress,
    orderItems,
    paymentInfo,
    itemPrice,
    shippingPrice,
    taxPrice,
    totalPrice,
  } = req.body;
  const order = await Order.create({
    shippingAddress,
    orderItems,
    paymentInfo,
    itemPrice,
    taxPrice,
    shippingPrice,
    totalPrice,
    paidAt: Date.now(),
    user: req.user._id,
  });
  res.status(200).json({
    success: true,
    order,
  });
};

//Get Single Order details
export const getOrderDetails = async (req, res, next) => {
  const order = await Order.findById(req.params.id).populate(
    "user",
    "name email",
  );
  if (!order) {
    return next(new HandleError("Order Not Found", 400));
  }
  res.status(200).json({
    success: true,
    order,
  });
};

// Get All Order Details
export const getAllOrderDetails = async (req, res, next) => {
  const order = await Order.find({ user: req.user._id });
  if (!order) {
    return next(new HandleError("Order Not Found", 404));
  }
  res.status(200).json({
    success: true,
    order,
  });
};

// Admin All Orders
export const getAllOrderByAdmin = async (req, res, next) => {
  const order = await Order.find().populate("user", "name email");
  if (!order) {
    return next(new HandleError("Order Not Found", 404));
  }
  let totalAmount = 0;
  order.forEach((or) => (totalAmount += or.totalPrice));
  res.status(200).json({
    success: true,
    order,
    totalAmount,
  });
};

// Admin delete orders
export const deleteOrdersByAdmin = async (req, res, next) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    return next(new HandleError("Order Not Found", 404));
  }
  if (order.orderStatus !== "Delivered") {
    return next(
      new HandleError(
        "The order is under processing and cannot be deleted",
        404,
      ),
    );
  }
  await Order.deleteOne({ _id: req.params.id });
  res.status(200).json({
    success: true,
    message: "Order deleted Successfully",
  });
};

//updateOrderStatus
export const updateOrderStatus = async (req, res, next) => {
  const id = req.params.id;

  const order = await Order.findById(id);

  if (!order) {
    return next(new errorHandler("Order not found", 404));
  }

  if (order.orderStatus === "Delivered") {
    return next(new errorHandler("This order is already been delivered", 404));
  }

  // Update Stock
  await Promise.all(
    order.orderItems.map((item) => updateQuantity(item.product, item.quantity)),
  );

  order.orderStatus = req.body.status;

  if (order.orderStatus === "Delivered") {
    order.deliveredAt = Date.now();
  }

  await order.save({ validateBeforeSave: false });

  res.status(200).json({
    success: true,
    order,
  });
};

async function updateQuantity(id, quantity) {
  const product = await Product.findById(id);

  if (!product) {
    throw new Error("Product not found");
  }

  product.stock -= quantity;

  await product.save({ validateBeforeSave: false });
}
