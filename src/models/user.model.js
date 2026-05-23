import { Schema, Types, model } from "mongoose";

const userSchema = new Schema({
    email: { type: String, required: true },
    password: { type: String, required: true },
    account: { type: Types.ObjectId, ref: 'account' }
});

export const userModel = model("user", userSchema);