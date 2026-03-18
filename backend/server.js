// importing all the requirements
import "./lib/env.js";
import express from "express";
import cookieParser from "cookie-parser";
//importing routes
import authRoutes from "./routes/auth.route.js";
import productRoutes from "./routes/product.route.js"; 
import cartRoutes from "./routes/cart.route.js";
import couponRoutes from "./routes/coupon.route.js";
import paymentRoutes from "./routes/payment.route.js";
import analyticsRoutes from "./routes/analytics.route.js";

// importing db connection
import { connectDB } from "./lib/db.js";

// creating express app
const app = express();
const PORT = process.env.PORT || 5000;
// middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
// using routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/coupons", couponRoutes); 
app.use("/api/payments", paymentRoutes);
app.use("/api/analytics", analyticsRoutes);
// starting the server

app.listen(PORT, () => {
    console.log("Server is running on http://localhost:" + PORT);

    connectDB();    
});
