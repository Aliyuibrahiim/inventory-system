import Order from '../models/orderModel.js'
import Product from '../models/productModel.js'

export const getOrders = async (req, res) => {
    const orders = await Order.find()
        .populate('product', 'name sku')
        .sort({ createdAt: -1 })
    res.json({ data: orders })
}

export const createOrder = async (req, res) => {
    const { type, product: productId, quantity, unitPrice, paymentMethod, notes } = req.body

    const product = await Product.findById(productId)
    if (!product) {
        return res.status(404).json({ message: 'Product not found' })
    }

    const qty = Number(quantity)
    if (type === 'stock_out' && product.quantity < qty) {
        return res.status(400).json({
            message: `Insufficient stock. Only ${product.quantity} unit(s) available.`,
        })
    }

    // Update product stock automatically
    product.quantity = type === 'stock_in' ? product.quantity + qty : product.quantity - qty
    await product.save()

    const created = await Order.create({
        type,
        product: productId,
        quantity: qty,
        unitPrice: Number(unitPrice),
        totalAmount: qty * Number(unitPrice),
        paymentMethod,
        notes,
        createdBy: req.admin.id,
    })

    const order = await created.populate('product', 'name sku')
    res.status(201).json({ data: order })
}

export const deleteOrder = async (req, res) => {
    const order = await Order.findByIdAndDelete(req.params.id)
    if (!order) return res.status(404).json({ message: 'Order not found' })
    res.json({ message: 'Order deleted' })
}