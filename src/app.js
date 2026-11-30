import express from "express";
import authRoutes from "./routes/authRoutes.js";
import dotenv from "dotenv";
import cors from "cors"
import connectDb from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";

const app = express();

app.use(express.json());

dotenv.config();
app.use(cors())

const PORT = process.env.PORT;

app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "true",
    message: "Health is good",
  });
});

app.use("/api/auth", authRoutes);

app.use("/api/users", userRoutes)

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  connectDb();
});
