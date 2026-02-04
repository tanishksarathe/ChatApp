import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import express from "express";
import AuthRouter from './src/routes/authRoutes.js'
import connectDB from "./src/config/db.js";

const app = express();

app.use(cors({origin : "http://localhost:5173"}))

app.use(express.json());

app.use("/auth", AuthRouter); // Role based access control /auth


const PORT = process.env.PORT || 8000;

app.get("/", (req, res) => {
  res.json({ message: "Server is sendig response" });
});

app.use((err, req, res, next) => {
  const ErrorMessage = err.message || "Something went wrong";
  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({ message: ErrorMessage });
});

app.listen(PORT, async() => {
  console.log(`Server is started at port : ${PORT}`);
  connectDB();
});