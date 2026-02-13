import { Schema, model } from "mongoose";

const ProductSubSchema = new Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    stock: { type: Number, default: 0 },
})

const BusinessSchema = new Schema({
    name: { type: String, required: true },
    products: [ProductSubSchema],
})

export const BusinessModel = model('business', BusinessSchema)