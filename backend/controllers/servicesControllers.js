import Services from "../models/servicesModel.js";

export const createService = async (req, res) => {
  try {
    const { serviceCode, serviceName, servicePrice } = req.body;

    const exists = await Services.findOne({ serviceCode });
    if (exists) {
      return res.status(400).json({ message: "Service already exists" });
    }

    const service = await Services.create({ serviceCode, serviceName, servicePrice });
    res.json(service);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getServices = async (req, res) => {
  try {
    const services = await Services.find();
    res.json(services);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
