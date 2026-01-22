import mongoose from "mongoose";

const serviceRecordSchema = new mongoose.Schema({
  car: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Car",
    required: true
  },
  service: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Service",
    required: true
  },
  serviceDate: {
    type: Date,
    required: true
  }
}, { timestamps: true });

const ServiceRecord = mongoose.model("ServiceRecord", serviceRecordSchema);

export default ServiceRecord