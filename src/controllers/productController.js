import Product from '../models/productModel.js'

export const getProducts = async (req, res) => {
    const products = await Product.find()
        .populate('category', 'name')
        .populate('supplier', 'name')
        .sort({ createdAt: -1 })
    res.json({ data: products })
}

export const createProduct = async (req, res) => {
    const created = await Product.create(req.body)
    const product = await created.populate([
        { path: 'category', select: 'name' },
        { path: 'supplier', select: 'name' },
    ])
    res.status(201).json({ data: product })
}

export const updateProduct = async (req, res) => {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
    })
        .populate('category', 'name')
        .populate('supplier', 'name')

    if (!product) return res.status(404).json({ message: 'Product not found' })
    res.json({ data: product })
}

export const deleteProduct = async (req, res) => {
    const product = await Product.findByIdAndDelete(req.params.id)
    if (!product) return res.status(404).json({ message: 'Product not found' })
    res.json({ message: 'Product deleted' })
}