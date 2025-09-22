import dotenv from "dotenv";
import express from "express";
import connectDB from "./config/db.js";
import productRoute from "./route/product-route.js"




dotenv.config();

connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json())



app.use('/api/products', productRoute)





app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})