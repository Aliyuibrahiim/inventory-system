import { Router } from 'express'
import {
    getSuppliers,
    createSupplier,
    updateSupplier,
    deleteSupplier,
} from '../controllers/supplierController.js'
import adminProtectRoutes from '../middlewares/adminProtectRoutes.js'
import validateObjectId from '../middlewares/validateObjectId.js'

const router = Router()

router.use(adminProtectRoutes)
router.route('/').get(getSuppliers).post(createSupplier)
router
    .route('/:id')
    .put(validateObjectId, updateSupplier)
    .delete(validateObjectId, deleteSupplier)

export default router