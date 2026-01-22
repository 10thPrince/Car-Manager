import Payment from "../models/paymentModel.js";

export const createPayment = async (req, res) => {
  try {
    const payment = await Payment.create(req.body);
    res.json(payment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getPayments = async (req, res) => {
  try {
    const payments = await Payment
      .find()
      .populate("car")
      .populate({
        path: "serviceRecord",
        populate: { path: "service" }
      });

    res.json(payments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
