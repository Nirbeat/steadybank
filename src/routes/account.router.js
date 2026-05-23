import { json, Router } from "express";
import { getAccountByNumber, setTransaction, handleAccountError } from "../controllers/account.controllers.js";

const router = Router();

router.get("/:accountNumber", getAccountByNumber);

router.use(json());

router.post("/transaction/:origin/:destiny", setTransaction);

router.use(handleAccountError);
export default router;