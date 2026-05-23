import UserDAO from "../models/dao/UserDAO.js";

export async function login(req, res, next) {
    try {
        const user = await UserDAO.getByEmail(req.body.email);
        res.status(200).json(user);
    } catch (error) {
        next(error);
    }
}

export async function handleSessionError(error, req, res, next) {
    res.status(500).json({ message: error.message })
}