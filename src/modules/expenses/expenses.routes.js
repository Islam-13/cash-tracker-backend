import { Router } from "express";

import * as EC from "./expenses.controller.js";

const router = Router();

router.post("/", EC.createExpense);

router.get("/", EC.getAllExpenses);

router.get("/:_id", EC.getExpense);

router.put("/:_id", EC.updateExpense);

router.delete("/:_id", EC.deleteExpense);

export default router;
