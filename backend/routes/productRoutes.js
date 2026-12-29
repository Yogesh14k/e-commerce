import express from "express";
import {
  addProducts,
  deleteProduct,
  getAllProducts,
  getSingleProduct,
  updateProduct,
  createProductReview,
  viewProductReview,
  viewAllProductsByAdmin,
  deleteReviewByAdmin,
} from "../controller/productController.js";
import { roleBasedAccess, verifyUser } from "../helper/userAuth.js";

const router = express.Router();

//User Side
router.route("/products").get(getAllProducts);
router.route("/product/:id").get(getSingleProduct);
router.route("/review").put(verifyUser, createProductReview);
router
  .route("/admin/reviews")
  .get(verifyUser, roleBasedAccess("admin"), viewProductReview);

// admin
router
  .route("/admin/product/create")
  .post(verifyUser, roleBasedAccess("admin"), addProducts);

router
  .route("/admin/product/:id")
  .put(verifyUser, roleBasedAccess("admin"), updateProduct)
  .delete(verifyUser, roleBasedAccess("admin"), deleteProduct);

router
  .route("/admin/reviews")
  .get(verifyUser, roleBasedAccess("admin"), viewProductReview)
  .delete(verifyUser, roleBasedAccess("admin"), deleteReviewByAdmin);

router
  .route("/admin/products")
  .get(verifyUser, roleBasedAccess("admin"), viewAllProductsByAdmin);

export default router;
