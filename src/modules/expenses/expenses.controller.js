import AppError from "../../utils/appError.js";
import { asyncHandler } from "../../utils/helpers.js";
import expenseModel from "../../../db/models/expense.model.js";

export const createExpense = asyncHandler(async (req, res, next) => {
  const newExpense = await expenseModel.create(req.body);

  res.status(201).json({ status: "success", newExpense });
});

export const getAllExpenses = asyncHandler(async (req, res, next) => {
  const expenses = await expenseModel.find();

  if (!expenses) return next(new AppError("Could not get expenses", 505));

  res.status(201).json({ status: "success", expenses });
});

export const getExpense = asyncHandler(async (req, res, next) => {
  const { _id } = req.params;

  const expense = await expenseModel.findById(_id);

  if (!expense) return next(new AppError("Could not get expense", 404));

  res.status(201).json({ status: "success", expense });
});

export const updateExpense = asyncHandler(async (req, res, next) => {
  const { _id } = req.params;

  const expense = await expenseModel.findByIdAndUpdatein(_id, req.body, {
    ReturnDocument: "after",
  });

  if (!expense) return next(new AppError("Could not update expense", 404));

  res.status(201).json({ status: "success", expense });
});

export const deleteExpense = asyncHandler(async (req, res, next) => {
  const { _id } = req.params;

  const expense = await expenseModel.findByIdAndDelete(_id);

  if (!expense) return next(new AppError("Could not delete expense", 404));

  res.status(201).json({ status: "success" });
});
