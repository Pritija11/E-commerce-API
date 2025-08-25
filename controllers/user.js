import { success } from 'zod/v4';
import {User} from '../Models/user.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// user register
export const register = async(req, res) => {

    const { name, email, password } = req.body;

    let user = await User.findOne({ email });
    if(user) {
        return res.status(400).json({ message: "User already exists", success: false });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    user = await User.create({ name, email, password: hashedPassword });

    res.json({message: "User registered successfully", success: true, user});
}

// user login

export const login = async(req, res) => {
    const { email, password } = req.body;

    let user = await User.findOne({ email });
    if(!user) {
        return res.status(400).json({ message: "User does not exist", success: false });
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if(!validPassword){
        return res.status(400).json({ message: "Invalid password", success: false });
    }



const token = jwt.sign({userId: user._id}, process.env.JWT_SECRET, {
        expiresIn: '1d'
    });

    res.json({ message: "User logged in successfully", success: true, token });

}
