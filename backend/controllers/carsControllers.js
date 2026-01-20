import Car from "../models/carsModel.js";


//@desc create or insert car
//route POST /car/create
//@acccess PRIVATE
export const insertCar = async (req, res) => {
    try {
        const { plateNumber, type, model, manufacturingYear, driverPhone, mechanicName } = req.body;

        if(!plateNumber){
            return res.status(400).json({Success: false, message: "Please insert in all required fleds"})
        }
        // Existance
        const carExist = await Car.findOne({plateNumber});

        if(carExist){
            return res.status(400).json({successs: false, message: "Car Alredy Exist"})
        }

        const car = await Car.create({plateNumber, type, model, manufacturingYear, driverPhone, mechanicName})
        res.status(201).json({success: true, message: "car Created successfull", data: car})

    } catch (err) {
        res.status(500).json({ Success: false, message: "System Error", err: err.message });
        console.log(err)
    }
}

//@desc get all cars
//route GET /car/
//@acccess PRIVATE
export const getCars = async (req, res) => {
  try {
    const cars = await Car.find();
    res.status(200).json({success: true, data: cars});
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};