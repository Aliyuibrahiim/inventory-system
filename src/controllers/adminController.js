import Admin from '../models/adminModel.js'
import { generateToken } from '../utils/jwt.js'

export const registerAdmin = async (req, res) => {
    const { name, email, password, role } = req.body

    const exists = await Admin.findOne({ email })
    if (exists) {
        return res.status(400).json({ message: 'Admin with this email already exists' })
    }

    const admin = await Admin.create({ name, email, password, role })
    const token = generateToken({ id: admin._id, role: admin.role })

    res.status(201).json({ admin, token })
}

export const loginAdmin = async (req, res) => {
    const { email, password } = req.body

    const admin = await Admin.findOne({ email }).select('+password')
    if (!admin || !(await admin.comparePassword(password))) {
        return res.status(401).json({ message: 'Invalid email or password' })
    }

    const token = generateToken({ id: admin._id, role: admin.role })
    res.json({ admin, token })
}

export const getProfile = async (req, res) => {
    const admin = await Admin.findById(req.admin.id)
    if (!admin) return res.status(404).json({ message: 'Admin not found' })
    res.json({ data: admin })
}