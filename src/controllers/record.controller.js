import recordService from "../services/record.service.js";

const createRecord = async (req, res) => {
  try {
    const record = await recordService.createRecord(req.body);
    res.status(201).json(record);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error creating record", error: error.message });
  }
};

const getRecords = async (req, res) => {
  try {
    const filters = req.query;
    const records = await recordService.getRecords(filters);
    res.json(records);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching records", error: error.message });
  }
};

const getRecordById = async (req, res) => {
  try {
    const record = await recordService.getRecordById(req.params.id);
    if (!record) {
      return res.status(404).json({ message: "Record not found" });
    }
    res.json(record);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching record", error: error.message });
  }
};

const updateRecord = async (req, res) => {
  try {
    const record = await recordService.updateRecord(req.params.id, req.body);
    if (!record) {
      return res.status(404).json({ message: "Record not found" });
    }
    res.json(record);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error updating record", error: error.message });
  }
};

const deleteRecord = async (req, res) => {
  try {
    const result = await recordService.deleteRecord(req.params.id);
    if (result.affected === 0) {
      return res.status(404).json({ message: "Record not found" });
    }
    res.json({ message: "Record deleted successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error deleting record", error: error.message });
  }
};

export default {
  createRecord,
  getRecords,
  getRecordById,
  updateRecord,
  deleteRecord,
};
