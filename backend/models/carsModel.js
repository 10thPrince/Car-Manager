import mongoose from "mongoose";

const CarSchema = new mongoose.Schema({
  plateNumber: {
    type: String,
    required: true,
    unique: true
  },
  type: String,
  model: String,
  manufacturingYear: Number,
  driverPhone: String,
  mechanicName: String
}, { timestamps: true });

const Car = mongoose.model("Car", CarSchema);

export default Car