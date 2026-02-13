import { Schema, model } from "mongoose";


const CartProductSubSchema = new Schema({
    productId: { type: Schema.Types.ObjectId },
    quantity: { type: Number, default: 1 },
})

const CartSchema = new Schema({
    user: { type: Schema.Types.ObjectId, ref: 'user' },
    business: { type: Schema.Types.ObjectId, ref: 'business' },
    products: [CartProductSubSchema],
})

export const CartModel = model('cart', CartSchema)