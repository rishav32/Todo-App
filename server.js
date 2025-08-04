import express from "express";
import dotenv from 'dotenv';
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/authRoutes.js"
import todoRoutes from "./routes/todoRoutes.js";
import userRoutes from "./routes/userRoutes.js";
dotenv.config();
const app= express();

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/todo", todoRoutes );
app.use("/api/user", userRoutes);


connectDB().then(()=>{
app.listen(8080,()=>{
    console.log("Server listening at port:8080")
})
})
