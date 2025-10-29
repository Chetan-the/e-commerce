import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.route.js";
import { connectDB } from "./lib/db.js";

dotenv.config();

const app=express();
const PORT=process.env.PORT||9999;


console.log()
app.use(express.json()); //allows use to parse the body of the request
app.use("/api/auth",authRoutes)
app.listen(PORT,()=>{
    console.log("server is running on "+PORT);
    connectDB();
})


// ixlmXcyDDRauOPVt