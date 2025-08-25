import jwt from 'jsonwebtoken';
import {User} from '../Models/user.js';

export const isAuthenticated = async(req, res, next) => {
    const token = req.header('Auth')

    if (!token) {
        return res.status(401).json({ message: "No token, authorization denied" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const id = decoded.userId;

    let user = await User.findById(id);

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }
    req.user = user;
    next();
}