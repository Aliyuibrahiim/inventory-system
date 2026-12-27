import mongoose from 'mongoose'

const expenseSchema = new mongoose.Schema(
    {
        title: { type: String, required: true, trim: true },
        category: {
            type: String,
            enum: ['utilities', 'rent', 'logistics', 'salaries', 'maintenance', 'other'],
            required: true,
        },
        amount: { type: Number, required: true, min: 0 },
        date: { type: Date, required: true, default: Date.now },
        notes: { type: String, trim: true, maxlength: 200, default: '' },
    },
    { timestamps: true }
)

export default mongoose.model('Expense', expenseSchema)