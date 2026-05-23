import { Router, json } from "express";
import { login, handleSessionError } from "../controllers/session.controllers.js";
import { generateAccount, generateUser } from "../../test/users.mock.js";
import UserDAO from "../models/dao/UserDAO.js";
import AccountDAO from "../models/dao/AccountDAO.js";

const router = Router();
router.post("/register", async (req, res, next) => {
    try {
        const user = generateUser();
        const account = generateAccount(user);

        const newUser = await UserDAO.create(user);
        await AccountDAO.create(account);

        res.status(201).json(newUser);
    } catch (error) {
        next(error);
    }
});

router.use(json());
router.post("/login", login);

router.use(handleSessionError);

export default router;