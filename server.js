import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import blogRoutes from "./routes/blogRoutes.js";

dotenv.config();
const app = express();


app.use(express.json());



app.use("/users", userRoutes);
app.use("/blogs", blogRoutes);



app.get("/", (req, res) => {
  res.send("Welcome to the User-Blog API 🚀");
});



connectDB();
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
