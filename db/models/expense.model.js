import { Schema, model } from "mongoose";

const expenseSchema = new Schema(
  {
    title: { type: String, required: true },
    cost: { type: Number, required: true },
    category: { type: String, required: true },
    notes: { type: String },
  },
  { timestamps: true, versionKey: false },
);

const expenseModel = model("expense", expenseSchema);

export default expenseModel;
