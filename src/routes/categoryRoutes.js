import { Router } from 'express'
import {
    getCategories,
    createCategory,
    updateCategory,
    deleteCategory,
} from '../controllers/categoryController.js'
import adminProtectRoutes from '../middlewares/adminProtectRoutes.js'
import validateObjectId from '../middlewares/validateObjectId.js'

const router = Router()

router.use(adminProtectRoutes)
router.route('/').get(getCategories).post(createCategory)
router
    .route('/:id')
    .put(validateObjectId, updateCategory)
    .delete(validateObjectId, deleteCategory)

export default router