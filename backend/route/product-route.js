import express from "express"
const router = express.Router()
import productController from "../controllers/product-controller.js"


router.get('/', productController.getAllProducts)
router.get('/:id', productController.getSingleProduct)
router.post('/', productController.postAProduct)
router.put('/:id', productController.updateAProduct)
router.delete('/:id', productController.deleteAProduct)

export default router;