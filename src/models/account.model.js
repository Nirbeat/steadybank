import { Schema, Types, model } from "mongoose";

const accountSchema = new Schema({
    number: String,
    balance: { type: Number, default: 0 }
});

export const accountModel = model('account', accountSchema);
