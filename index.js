import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js";
import morgan from "morgan";
import connectDB from "./config/db.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(morgan("dev"));

connectDB();
app.use("/api/auth", authRoutes);

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
