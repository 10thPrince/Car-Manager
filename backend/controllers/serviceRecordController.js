import ServiceRecord from "../models/serviceRecordModel.js";

export const createServiceRecord = async (req, res) => {
  try {
    const record = await ServiceRecord.create(req.body);
    res.json(record);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getServiceRecords = async (req, res) => {
  try {
    const records = await ServiceRecord
      .find()
      .populate("car")
      .populate("service");

    res.json(records);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateServiceRecord = async (req, res) => {
  try {
    const record = await ServiceRecord.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(record);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteServiceRecord = async (req, res) => {
  try {
    await ServiceRecord.findByIdAndDelete(req.params.id);
    res.json({ message: "Service record deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
