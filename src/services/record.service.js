import { AppDataSource } from "../config/db.js";
import { Record } from "../entities/Record.js";

const recordRepo = AppDataSource.getRepository(Record);

const createRecord = async (data) => {
  const record = recordRepo.create(data);
  return await recordRepo.save(record);
};

const getRecords = async (filters = {}) => {
  const where = {};

  if (filters.type) where.type = filters.type;
  if (filters.category) where.category = filters.category;
  if (filters.startDate && filters.endDate) {
    where.date = {
      $gte: new Date(filters.startDate),
      $lte: new Date(filters.endDate),
    };
  } else if (filters.startDate) {
    where.date = { $gte: new Date(filters.startDate) };
  } else if (filters.endDate) {
    where.date = { $lte: new Date(filters.endDate) };
  }

  const options = { where };
  if (filters.limit) options.take = parseInt(filters.limit);
  if (filters.offset) options.skip = parseInt(filters.offset);

  return await recordRepo.find(options);
};

const getRecordById = async (id) => {
  return await recordRepo.findOne({ where: { id: parseInt(id) } });
};

const updateRecord = async (id, data) => {
  await recordRepo.update(id, data);
  return await recordRepo.findOne({ where: { id: parseInt(id) } });
};

const deleteRecord = async (id) => {
  return await recordRepo.delete(id);
};

const getRecordsByCategory = async () => {
  const records = await recordRepo.find();
  const categoryTotals = {};

  records.forEach((record) => {
    if (!categoryTotals[record.category]) {
      categoryTotals[record.category] = { income: 0, expense: 0, net: 0 };
    }

    if (record.type === "income") {
      categoryTotals[record.category].income += parseFloat(record.amount);
    } else {
      categoryTotals[record.category].expense += parseFloat(record.amount);
    }

    categoryTotals[record.category].net =
      categoryTotals[record.category].income -
      categoryTotals[record.category].expense;
  });

  return categoryTotals;
};

const getMonthlyTrends = async (year = new Date().getFullYear()) => {
  const records = await recordRepo.find();
  const monthlyData = {};

  // Initialize months
  for (let i = 1; i <= 12; i++) {
    monthlyData[i] = { income: 0, expense: 0, net: 0 };
  }

  records.forEach((record) => {
    const recordDate = new Date(record.date);
    if (recordDate.getFullYear() === year) {
      const month = recordDate.getMonth() + 1;
      if (record.type === "income") {
        monthlyData[month].income += parseFloat(record.amount);
      } else {
        monthlyData[month].expense += parseFloat(record.amount);
      }
      monthlyData[month].net =
        monthlyData[month].income - monthlyData[month].expense;
    }
  });

  return monthlyData;
};

export default {
  createRecord,
  getRecords,
  getRecordById,
  updateRecord,
  deleteRecord,
  getRecordsByCategory,
  getMonthlyTrends,
};
