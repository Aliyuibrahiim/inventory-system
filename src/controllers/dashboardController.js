import Product from '../models/productModel.js'
import Category from '../models/categoryModel.js'
import Order from '../models/orderModel.js'
import Expense from '../models/expenseModel.js'

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export const getDashboardSummary = async (req, res) => {
    const [products, totalCategories, orders, expenses] = await Promise.all([
        Product.find().populate('category', 'name'),
        Category.countDocuments(),
        Order.find(),
        Expense.find(),
    ])

    // 1. KPI stats
    const lowStock = products.filter((p) => p.quantity <= p.reorderLevel)
    const inventoryValue = products.reduce(
        (sum, p) => sum + p.quantity * p.sellingPrice,
        0
    )

    const now = new Date()
    const monthlyExpenses = expenses
        .filter((e) => {
            const d = new Date(e.date)
            return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
        })
        .reduce((sum, e) => sum + e.amount, 0)

    // 2. Stock distribution by category (for DoughnutChart)
    const categoryMap = {}
    products.forEach((p) => {
        const name = p.category?.name || 'Uncategorized'
        categoryMap[name] = (categoryMap[name] || 0) + p.quantity
    })
    const categories = Object.entries(categoryMap).map(([name, value]) => ({ name, value }))

    // 3. Monthly revenue (stock_out) vs expenses (for BarChart)
    const monthlyMap = {}
    MONTH_NAMES.forEach((m) => {
        monthlyMap[m] = { month: m, revenue: 0, expenses: 0 }
    })

    orders.forEach((o) => {
        if (o.type === 'stock_out') {
            const m = MONTH_NAMES[new Date(o.createdAt).getMonth()]
            monthlyMap[m].revenue += o.totalAmount
        }
    })

    expenses.forEach((e) => {
        const m = MONTH_NAMES[new Date(e.date).getMonth()]
        monthlyMap[m].expenses += e.amount
    })

    const monthly = MONTH_NAMES.map((m) => monthlyMap[m])

    res.json({
        data: {
            stats: {
                totalProducts: products.length,
                totalCategories,
                lowStockCount: lowStock.length,
                inventoryValue,
                monthlyExpenses,
            },
            monthly,
            categories,
            lowStock,
        },
    })
}