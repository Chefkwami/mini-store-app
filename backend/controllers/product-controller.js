import Product from "../models/product.model.js"

const getAllProducts = async(req, res) => {
    try {
        const allProducts = await Product.find({})
        if (allProducts.length > 0) {
            res.status(200).json({
                sucess: true,
                message: 'List of products sucessfully fetched',
                data: allProducts
            })
        } else {
            res.status(404).json({
                success: false,
                message: 'No product in the database'
            })
        }



    } catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message: 'Something went wrong, try again'
        })

    }

}

const getSingleProduct = async(req, res) => {
    try {

        const productById = req.params.id;
        const bookDetailsById = await Product.findById(productById)
        if (!productById) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            })
        } {
            res.status(200).json({
                success: true,
                message: 'Product fetched successsfully',
                data: bookDetailsById
            })
        }

    } catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message: 'Something went wrong, try again!'
        })
    }

}

const postAProduct = async(req, res) => {
    try {
        const newProductData = req.body;
        const newProduct = await Product.create(newProductData)
        if (newProduct) {
            res.status(201).json({
                success: true,
                message: 'Product successfully added',
                data: newProduct
            })
        }

    } catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message: 'Something went wrong, try again'
        })

    }

}


const updateAProduct = async(req, res) => {
    const updateProduct = req.body
    const productId = req.params.id
    const updatedProduct = await Product.findByIdAndUpdate(productId, updateProduct, { new: true, runValidators: true })
    if (!productId) {
        return res.status(404).json({
            success: false,
            message: 'Product not found'
        })
    } {
        res.status(200).json({
            success: true,
            message: 'Product successfully updated',
            data: updatedProduct
        })
    }

}

const deleteAProduct = async(req, res) => {
    try {
        const productDetails = req.params.id
        const deletedProduct = await Product.findByIdAndDelete(productDetails)
        if (!productDetails) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            })
        } {
            res.status(200).json({
                success: true,
                message: 'Product Successfully Deleted',
                data: deletedProduct
            })
        }

    } catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message: 'Something went wrong, try again'
        })
    }

}


export default { getAllProducts, postAProduct, getSingleProduct, deleteAProduct, updateAProduct }