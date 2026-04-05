import Record from "../models/Record.js";
import mongoose from "mongoose";

export const getDashboard = async (req, res) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user.id);

    //income
    const incomeResult = await Record.aggregate([
      { $match: { userId: userId, type: "income" } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);

    //expenses
    const expenseResult = await Record.aggregate([
      { $match: { userId: userId, type: "expense" } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);

    const totalIncome = incomeResult[0]?.total || 0;
    const totalExpense = expenseResult[0]?.total || 0;

    //catg break
    const categoryBreakdown = await Record.aggregate([
      { $match: { userId: userId } },
      {
        $group: {
          _id: "$category",
          total: { $sum: "$amount" },
        },
      },
    ]);

    // recent trans.
    const recent = await Record.find({ userId: userId })
      .sort({ date: -1 })
      .limit(5);

    res.json({
      success: true,
      totalIncome,
      totalExpense,
      netBalance: totalIncome - totalExpense,
      categoryBreakdown,
      recentTransactions: recent,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};