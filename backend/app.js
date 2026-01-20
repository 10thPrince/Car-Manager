import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/db.js";
import userRoutes from './routes/userRoutes.js';
import carRoutes from './routes/carsRoutes.js';
import cors from 'cors'

dotenv.config();

connectDB();

const app = express();
const port = process.env.PORT;

app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({Success: true, Message: "App running SuccessFull"})
})

app.use('/users', userRoutes);
app.use('/car', carRoutes);

app.listen(port, ()=>{
    console.log(`App running on Port ${port}`)
})