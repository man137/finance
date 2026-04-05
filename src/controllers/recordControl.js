import Record from "../models/Record.js";
import mongoose from "mongoose";

export const createRecord = async (req, res) => {
  try {
    const { amount, type, category, date, note } = req.body;

    if (!amount || !type || !category) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    const record = await Record.create({
      userId: new mongoose.Types.ObjectId(req.user.id),
      amount,
      type,
      category,
      date,
      note,
    });

    res.status(201).json({ success: true, data: record });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const getRecords = async (req, res) => {
  try {
    const { type, category, startDate, endDate } = req.query;

    let filter = { userId: new mongoose.Types.ObjectId(req.user.id) };

    if (type) filter.type = type;
    if (category) filter.category = category;

    if (startDate && endDate) {
      filter.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      };
    }

    const records = await Record.find(filter).sort({ date: -1 });

    res.json({ success: true, data: records });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const updateRecord = async (req, res) => {
  try {
    const record = await Record.findById(req.params.id);

    if (!record) {
      return res.status(404).json({ message: "Record not found" });
    }

  
    if (record.userId.toString() !== req.user.id.toString()) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    Object.assign(record, req.body);
    await record.save();

    res.json({ success: true, data: record });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const deleteRecord = async (req, res) => {
  try {
    const record = await Record.findById(req.params.id);

    if (!record) {
      return res.status(404).json({ message: "Record not found" });
    }

    if (record.userId.toString() !== req.user.id.toString()) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    await record.deleteOne();

    res.json({ success: true, message: "Record deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};