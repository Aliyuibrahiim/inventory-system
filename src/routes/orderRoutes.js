import { Router } from 'express'
import { getOrders, createOrder, deleteOrder } from '../controllers/orderController.js'
import adminProtectRoutes from '../middlewares/adminProtectRoutes.js'
import validateObjectId from '../middlewares/validateObjectId.js'

const router = Router()

router.use(adminProtectRoutes)
router.route('/').get(getOrders).post(createOrder)
router.route('/:id').delete(validateObjectId, deleteOrder)

export default router