import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({
  car: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Car",
    required: true
  },
  serviceRecord: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "ServiceRecord",
    required: true
  },
  amountPaid: {
    type: Number,
    required: true
  },
  paymentDate: {
    type: Date,
    required: true
  }
}, { timestamps: true });

const Payment = mongoose.model("Payment", paymentSchema);
export default Payment

