import { Router } from 'express'
import { getDashboardSummary } from '../controllers/dashboardController.js'
import adminProtectRoutes from '../middlewares/adminProtectRoutes.js'

const router = Router()

router.get('/', adminProtectRoutes, getDashboardSummary)

export default router