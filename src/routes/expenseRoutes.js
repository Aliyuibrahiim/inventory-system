import { Router } from 'express'
import {
    getExpenses,
    createExpense,
    updateExpense,
    deleteExpense,
} from '../controllers/expenseController.js'
import adminProtectRoutes from '../middlewares/adminProtectRoutes.js'
import validateObjectId from '../middlewares/validateObjectId.js'

const router = Router()

router.use(adminProtectRoutes)
router.route('/').get(getExpenses).post(createExpense)
router
    .route('/:id')
    .put(validateObjectId, updateExpense)
    .delete(validateObjectId, deleteExpense)

export default router