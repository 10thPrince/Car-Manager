import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Please Fill in the name field!"]
    },
    email: {
        type: String,
        reqiured: [true, "Please Fill in the email field!"]
    },
    password: {
        type: String,
        required: [true, "Please fill in the password field!"]
    }
}, {
    timestamps: true
})

const User = mongoose.model("User", UserSchema);

export default User