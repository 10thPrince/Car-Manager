import User from "../models/userModel.js";
import bcrypt, { hash } from 'bcryptjs';
import generateToken from "../utils/generateToken.js";


//@desc get all users
//route GET /user/getall
//@access PRIVATE
export const getUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password")

        res.status(200).json({ Success: true, message: "Here are all users", data: users })
    } catch (err) {
        res.status(500).json({ success: false, message: 'system Error!' })
        console.log(err)
    }
};

// @desc Get user profile
// route GET /user/profile
// @access Private
export const getUserProfile = async (req, res) => {
    try {
        const id = req.user._id;
        const user = await User.findById(id).select("-password");

        res.status(200).json(user);
    } catch (err) {
        res.status(500).json({ success: false, message: 'system Error!' })
        console.log(err)
    }

}



//@desc register a user
//route POST /user/
//@access PUBLIC
export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ Success: false, message: "Please fil in all required Fields!" })
        }

        //check existance

        const userExist = await User.findOne({ email });

        if (userExist) {
            return res.status(400).json({ success: false, message: "User Alredy Exist!" })
        }

        //HAsh password

        const hashedPassword = await hash(password, 10);

        //new user

        const newUser = {
            name,
            email,
            password: hashedPassword
        }

        const user = await User.create(newUser);
        if (user) {
            const token = generateToken(user._id)
            res.status(201).json({
                success: true, message: "User Created Successfull",
                _id: user._id,
                name: user.name,
                email: user.email,
                token
            })
        } else {
            res.status(400).json({ success: false, message: 'INVALID USER DATA' })
        }
    } catch (err) {
        res.status(500).json({ Success: false, message: "System Error", err: err.message });
        console.log(err)
    }
}

// @desc Login a new user
// route POST /user/login
// @access Public
export const login = async (req, res) => {
    try {


        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ success: false, message: 'Please add all fields!' })

        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({ success: false, message: 'User Do not Exist' })
        }


        if (user && (await bcrypt.compare(password, user.password))) {
            const token = generateToken(user._id);

            res.status(200).json({
                _id: user.id,
                name: user.name,
                email: user.email,
                token,
            })
        } else {
            res.status(400).json({ success: false, message: 'Invalid credentials' })
        }
    } catch (err) {
        res.status(500).json({ Success: false, message: "System Error", err: err.message });
        console.log(err)
    }
}

// @desc Logout a new user
// route POST /user/logout
// @access PRIVATE
export const logout = async (req, res) => {
    try {
        res.cookie('jwt', '', {
            httpOnly: true,
            expires: new Date(0)
        })

        res.status(200).json({ message: 'User Logged Out' })
    } catch (err) {
        res.status(500).json({ Success: false, message: "System Error", err: err.message });
        console.log(err)
    }

}