import mongoose from "mongoose"

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    price: {
        type: Number,
        required: true,
        trim: true,
        default: 0.0,
    },
    image: {
        type: String,
        trim: true
    }
}, { timestamps: true })

const Product = mongoose.model("Product", productSchema)

export default Product;