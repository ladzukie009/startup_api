import express from "express";
import dotenv from "dotenv";

import authRoute from "./routes/auth.route.js";
import connectDB from "./config/database.js";

const app = express();
app.use(express.json());
dotenv.config();

const PORT = process.env.PORT || 5001;

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.use("/api/auth", authRoute);

app.listen(PORT, () => {
  connectDB();
  console.log(`API server running on port: ${PORT}`);
});
