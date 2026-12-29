// const express = require("express");
// const app = express();
// module.exports = app; Common JS module

import express from "express";
import product from "./routes/productRoutes.js";
import user from "./routes/userRoutes.js";
import order from "./routes/orderRoutes.js";
import errorHandler from "./middleware/error.js";
import cookieParser from "cookie-parser";
import fileUpload from "express-fileupload";

const app = express(); //object

//Routes
app.use(express.json()); // middleware
app.use(cookieParser()); // middleware
app.use(fileUpload());

app.use("/api/v1/", product);
app.use("/api/v1/", user);
app.use("/api/v1/", order);
app.use(errorHandler);
export default app;
