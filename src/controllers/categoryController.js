import Category from '../models/categoryModel.js'

export const getCategories = async (req, res) => {
    const categories = await Category.find().sort({ createdAt: -1 })
    res.json({ data: categories })
}

export const createCategory = async (req, res) => {
    const category = await Category.create(req.body)
    res.status(201).json({ data: category })
}

export const updateCategory = async (req, res) => {
    const category = await Category.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
    })
    if (!category) return res.status(404).json({ message: 'Category not found' })
    res.json({ data: category })
}

export const deleteCategory = async (req, res) => {
    const category = await Category.findByIdAndDelete(req.params.id)
    if (!category) return res.status(404).json({ message: 'Category not found' })
    res.json({ message: 'Category deleted' })
}