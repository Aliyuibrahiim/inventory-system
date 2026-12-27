import { Router } from 'express'
import { registerAdmin, loginAdmin, getProfile } from '../controllers/adminController.js'
import adminProtectRoutes from '../middlewares/adminProtectRoutes.js'

const router = Router()

router.post('/register', registerAdmin)
router.post('/login', loginAdmin)
router.get('/me', adminProtectRoutes, getProfile)

export default router