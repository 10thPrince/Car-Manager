import express from "express"
import { 
    getUserProfile,
    getUsers,
    login,
    logout,
    register
 } from "../controllers/userControllers.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get('/getall', getUsers);
router.post('/', register);
router.post('/login', login);
router.post('/logout', logout);
router.get('/profile', protect, getUserProfile)


export default router