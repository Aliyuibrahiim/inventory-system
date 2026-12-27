import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import errorHandler from './middlewares/errorHandler.js'
import config from './config/config.js'
import adminRoutes from './routes/adminRoutes.js'
import categoryRoutes from './routes/categoryRoutes.js'
import supplierRoutes from './routes/supplierRoutes.js'
import productRoutes from './routes/productRoutes.js'
import orderRoutes from './routes/orderRoutes.js'
import expenseRoutes from './routes/expenseRoutes.js'
import dashboardRoutes from './routes/dashboardRoutes.js'
// import authRoutes from './routes/authRoutes.js'

const app = express()
const api = config.api

app.use(express.json())
app.use(cors())
app.use(helmet())

app.use(`${api}/admin`, adminRoutes)
app.use(`${api}/categories`, categoryRoutes)
app.use(`${api}/suppliers`, supplierRoutes)
app.use(`${api}/products`, productRoutes)
app.use(`${api}/orders`, orderRoutes)
app.use(`${api}/expenses`, expenseRoutes)
app.use(`${api}/dashboard`, dashboardRoutes)

app.get('/', (req, res) => {
    res.json({ message: 'Inventory System API is running' })
})

app.use(errorHandler)

export default app