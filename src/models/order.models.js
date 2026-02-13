import { Schema, model } from "mongoose";

const OrderProductSubSchema = new Schema({
    productId: { type: Schema.Types.ObjectId },
    name: { type: String, required: true },
    unitPrice: { type: Number, required: true },
    quantity: { type: Number, default: 1 },
})

const OrderSchema = new Schema({
    purchase_datetime: { type: Date, default: Date.now },
    orderNumber: { type: String, required: true },
    business: { type: Schema.Types.ObjectId, ref: "business", required: true },
    user: { type: Schema.Types.ObjectId, ref: "user", required: true },
    products: [OrderProductSubSchema],
    amount: { type: Number, required: true },
    purchaser: { type: String, required: true },
})

export const OrderModel = model('order', OrderSchema)
