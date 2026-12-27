import mongoose from 'mongoose'

const orderSchema = new mongoose.Schema(
    {
        type: {
            type: String,
            enum: ['stock_in', 'stock_out'],
            required: true,
        },
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Product',
            required: true,
        },
        quantity: { type: Number, required: true, min: 1 },
        unitPrice: { type: Number, required: true, min: 0 },
        totalAmount: { type: Number, required: true, min: 0 },
        paymentMethod: {
            type: String,
            enum: ['cash', 'transfer', 'card'],
            default: 'cash',
        },
        notes: { type: String, trim: true, maxlength: 200, default: '' },
        createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' },
    },
    { timestamps: true }
)

export default mongoose.model('Order', orderSchema)