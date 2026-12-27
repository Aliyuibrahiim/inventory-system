import { Router } from 'express'
import {
    getProducts,
    createProduct,
    updateProduct,
    deleteProduct,
} from '../controllers/productController.js'
import adminProtectRoutes from '../middlewares/adminProtectRoutes.js'
import validateObjectId from '../middlewares/validateObjectId.js'

const router = Router()

router.use(adminProtectRoutes)
router.route('/').get(getProducts).post(createProduct)
router
    .route('/:id')
    .put(validateObjectId, updateProduct)
    .delete(validateObjectId, deleteProduct)

export default router