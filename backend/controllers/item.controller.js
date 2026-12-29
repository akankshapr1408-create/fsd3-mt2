const mongoose = require("mongoose");
const Item = require("../models/Item");

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const createItem = async (req, res) => {
  try {
    const {
      itemName,
      description,
      reportType,
      category,
      location,
      reportDate,
      studentName,
      rollNumber,
      contactEmail,
    } = req.body;

    const newItem = await Item.create({
      itemName,
      description,
      reportType,
      category,
      location,
      reportDate,
      studentName,
      rollNumber,
      contactEmail,
      status: "Open",
    });

    res.status(201).json(newItem);
  } catch (error) {
    if (error.name === "ValidationError") {
      const errors = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({ message: errors[0], errors });
    }
    res.status(500).json({ message: "Failed to create item report" });
  }
};

const getAllItems = async (req, res) => {
  try {
    const { search, reportType, category, status } = req.query;
    const filter = {};

    if (search && search.trim()) {
      filter.itemName = { $regex: escapeRegex(search.trim()), $options: "i" };
    }

    if (reportType && reportType !== "All") {
      filter.reportType = reportType;
    }

    if (category && category !== "All") {
      filter.category = category;
    }

    if (status && status !== "All") {
      filter.status = status;
    }

    const items = await Item.find(filter).sort({ createdAt: -1 });
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch item reports" });
  }
};

const getItemById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid item ID" });
    }

    const item = await Item.findById(id);

    if (!item) {
      return res.status(404).json({ message: "Item report not found" });
    }

    res.status(200).json(item);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch item report" });
  }
};

const updateItem = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid item ID" });
    }

    const allowedFields = [
      "itemName",
      "description",
      "reportType",
      "category",
      "location",
      "reportDate",
      "studentName",
      "rollNumber",
      "contactEmail",
      "status",
    ];

    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: "No valid fields provided for update" });
    }

    const updatedItem = await Item.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedItem) {
      return res.status(404).json({ message: "Item report not found" });
    }

    res.status(200).json(updatedItem);
  } catch (error) {
    if (error.name === "ValidationError") {
      const errors = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({ message: errors[0], errors });
    }
    res.status(500).json({ message: "Failed to update item report" });
  }
};

const deleteItem = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid item ID" });
    }

    const deletedItem = await Item.findByIdAndDelete(id);

    if (!deletedItem) {
      return res.status(404).json({ message: "Item report not found" });
    }

    res.status(200).json({ message: "Item report deleted successfully", id });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete item report" });
  }
};

module.exports = {
  createItem,
  getAllItems,
  getItemById,
  updateItem,
  deleteItem,
};
