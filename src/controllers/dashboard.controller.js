import { AppDataSource } from "../config/db.js";
import { Record } from "../entities/Record.js";
import { redis } from "../config/redis.js";
import recordService from "../services/record.service.js";

const getDashboard = async (req, res) => {
  try {
    // cache check
    const cached = await redis.get("dashboard");
    if (cached) {
      return res.json(JSON.parse(cached));
    }

    const repo = AppDataSource.getRepository(Record);
    const records = await repo.find();

    let income = 0;
    let expense = 0;

    records.forEach((r) => {
      if (r.type === "income") income += parseFloat(r.amount);
      else expense += parseFloat(r.amount);
    });

    // Get category-wise totals
    const categoryTotals = await recordService.getRecordsByCategory();

    // Get monthly trends for current year
    const monthlyTrends = await recordService.getMonthlyTrends();

    // Get recent activity (last 5 records)
    const recentActivity = await repo.find({
      order: { date: "DESC" },
      take: 5,
    });

    const data = {
      totalIncome: income,
      totalExpense: expense,
      net: income - expense,
      categoryTotals,
      monthlyTrends,
      recentActivity: recentActivity.map((record) => ({
        id: record.id,
        amount: record.amount,
        type: record.type,
        category: record.category,
        date: record.date,
        note: record.note,
      })),
    };

    await redis.set("dashboard", JSON.stringify(data), "EX", 60);

    res.json(data);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching dashboard", error: error.message });
  }
};

export default { getDashboard };
