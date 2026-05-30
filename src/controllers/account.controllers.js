import AccountDAO from "../models/dao/AccountDAO.js";

export async function getAccountByNumber(req, res, next) {
    try {
        const requiredAccount = await AccountDAO.getByNumber(req.params.accountNumber);
        res.json(requiredAccount);
    } catch (error) {
        next(error);
    }
}

export async function setTransaction(req, res, next) {
    try {
        const { origin, destiny } = req.params;
        const { amount } = req.body;
        const result = await AccountDAO.setTransaction(origin, destiny, amount);
        res.json({ message: "Transferencia exitosa", result });
    } catch (error) {
        next(error);
    }
}

export async function handleAccountError(error, req, res, next) {
    res.send("ocurrio un error en la peticion");
}