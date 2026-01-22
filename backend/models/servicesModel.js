import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema({
  serviceCode: {
    type: String,
    required: true,
    unique: true
  },
  serviceName: {
    type: String,
    required: true
  },
  servicePrice: {
    type: Number,
    required: true
  }
}, { timestamps: true });

const Services = mongoose.model("Service", serviceSchema);
export default Services 