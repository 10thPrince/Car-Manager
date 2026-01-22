import Payment from "../models/paymentModel.js";

export const generateBill = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id)
      .populate("car")
      .populate({
        path: "serviceRecord",
        populate: { path: "service" }
      });

    if (!payment) {
      return res.status(404).json({ message: "Payment not found" });
    }

    const bill = {
      billNumber: payment._id,
      date: payment.paymentDate,
      car: {
        plateNumber: payment.car.plateNumber,
        type: payment.car.type,
        model: payment.car.model,
        driverPhone: payment.car.driverPhone,
        mechanicName: payment.car.mechanicName
      },
      service: {
        name: payment.serviceRecord.service.serviceName,
        price: payment.serviceRecord.service.servicePrice
      },
      amountPaid: payment.amountPaid
    };

    res.json(bill);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
