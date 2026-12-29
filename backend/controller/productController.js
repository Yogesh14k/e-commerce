import Product from "../models/productModel.js";
import APIHelper from "../helper/APIHelper.js";
import errorHandler from "../helper/handleError.js";
import HandleError from "../helper/handleError.js";
// create product

export const addProducts = async (req, res) => {
  //console.log(req.body);
  req.body.user = req.user.id;
  const product = await Product.create(req.body);
  res.status(201).json({
    success: true,
    product,
  });
};

export const updateProduct = async (req, res) => {
  const id = req.params.id;
  const product = await Product.findByIdAndUpdate(id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!product) {
    return res
      .status(500)
      .json({ success: false, message: "Product Not Found" });
  }
  return res.status(200).json({ success: true, product });
};

export const deleteProduct = async (req, res) => {
  const id = req.params.id;
  let product = await Product.findByIdAndDelete(id);
  if (!product) {
    return res
      .status(500)
      .json({ success: false, message: "Product Not Found" });
  }
  return res
    .status(200)
    .json({ success: true, message: "Product deleted successfully" });
};

export const getAllProducts = async (req, res, next) => {
  //const products = await Product.find();
  //console.log(req.query.keyword);
  const pageLimit = 6;

  const apiHelper = new APIHelper(Product.find(), req.query).search().filter();
  const filteredQuery = apiHelper.query.clone();
  const productCount = await filteredQuery.countDocuments();

  const totalPages = Math.ceil(productCount / pageLimit);
  const page = Number(req.query.page) || 1;

  if (totalPages > 0 && page > totalPages) {
    return next(new errorHandler("This page does not exist", 404));
  }
  apiHelper.pagination(pageLimit);
  const products = await apiHelper.query;
  //console.log(products);
  res.status(200).json({
    success: true,
    products,
    productCount,
    pageLimit,
    totalPages,
    currentPage: page,
  });
};

export const getSingleProduct = async (req, res) => {
  // console.log(req.params.id)
  const id = req.params.id;
  const product = await Product.findById(id);
  if (!product) {
    return res
      .status(500)
      .json({ success: false, message: "Product Not Found" });
  }
  return res.status(200).json({ success: true, product });
};

export const createProductReview = async (req, res, next) => {
  const { rating, comment, productId } = req.body;
  const review = {
    user: req.user._id,
    name: req.user.name,
    avatar: req.user.avatar.url,
    rating: Number(rating),
    comment,
  };
  const product = await Product.findById(productId);
  if (!product) {
    return next(new HandleError("Product Not Found", 400));
  }

  const reviewExists = product.reviews.find(
    (review) => review.user.toString() == req.user.id,
  );

  if (reviewExists) {
    // ✅ Fixed: changed 'product.review' to 'product.reviews'
    product.reviews.forEach((review) => {
      if (review.user.toString() === req.user.id) {
        review.rating = rating;
        review.comment = comment;
      }
    });
  } else {
    product.reviews.push(review);
  }

  product.noOfReviews = product.reviews.length;

  let sum = 0;
  product.reviews.forEach((review) => {
    sum = sum + review.rating;
  });
  product.ratings =
    product.reviews.length > 0 ? sum / product.reviews.length : 0;

  await product.save({ validateBeforeSave: false });
  res.status(200).json({
    success: true,
    product,
  });
};

//View Product Review
export const viewProductReview = async (req, res, next) => {
  const product = await Product.findById(req.query.id);
  if (!product) {
    return next(new HandleError("Product Not Found", 400));
  }
  res.status(200).json({
    success: true,
    reviews: product.reviews,
  });
};

// Admin view All product

export const viewAllProductsByAdmin = async (req, res) => {
  const product = await Product.find();
  res.status(200).json({
    success: true,
    product,
  });
};

//Admin Delete Review
export const deleteReviewByAdmin = async (req, res, next) => {
  const product = await Product.findById(req.query.productId);
  if (!product) {
    return next(new HandleError("Product Not Found", 400));
  }
  const reviews = product.reviews.filter(
    (review) => review._id.toString() !== req.query.id.toString(),
  );
  let sum = 0;
  reviews.forEach((review) => {
    sum += review.rating;
  });
  const ratings = reviews.length > 0 ? sum / reviews.length : 0;
  const noOfReviews = reviews.length;

  await Product.findByIdAndUpdate(
    req.query.productId,
    {
      reviews,
      ratings,
      noOfReviews,
    },
    { new: true, runValidators: true },
  );
  res.status(200).json({
    success: true,
    message: "Review Deleted Successfully",
  });
};
