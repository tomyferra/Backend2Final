import { Schema, model } from "mongoose";

const UserSchema = new Schema({
    first_name: { type: String, required: true },
    last_name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    pedidos: [{ type: Schema.Types.ObjectId, ref: 'order' }],
    cart: [{ type: Schema.Types.ObjectId, ref: 'cart' }],
})

export const UserModel = model('user', UserSchema)
