import mongoose from "mongoose";
import colors from "@colors/colors";

const connectDB = async() => {
    try {
        const connect = await mongoose.connect(process.env.MONGO_URL);

        console.log(colors.blue(`DB Connected Successfull ${connect.connection.host}, ${connect.connection.name}`));
    } catch (error) {
        console.log(colors.red(`An Error Occured Connecting to DB ${error}`));
        process.exit(1);
    }
}

export default connectDB