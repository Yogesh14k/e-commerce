import express from "express";
import { roleBasedAccess, verifyUser } from "../helper/userAuth.js";
import {
  createNewOrder,
  getOrderDetails,
  getAllOrderDetails,
  getAllOrderByAdmin,
  deleteOrdersByAdmin,
  updateOrderStatus,
} from "../controller/orderController.js";

const router = express.Router();

router.route("/new/order").post(verifyUser, createNewOrder);
router.route("/order/:id").get(verifyUser, getOrderDetails);
router.route("/orders/user").get(verifyUser, getAllOrderDetails);

//admin
router
  .route("/admin/orders")
  .get(verifyUser, roleBasedAccess("admin"), getAllOrderByAdmin);

router
  .route("/admin/order/:id")
  .delete(verifyUser, roleBasedAccess("admin"), deleteOrdersByAdmin)
  .put(verifyUser, roleBasedAccess("admin"), updateOrderStatus);

export default router;
