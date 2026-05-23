import { dbConnect } from "../src/config/database.js";
import { generateAccount, generateUser } from "./users.mock.js";
import { userModel } from "../src/models/user.model.js";
import { accountModel } from "../src/models/account.model.js";

dbConnect().then(() => console.log("conectado a DB"));


for (let i = 0; i < 300; i++) {

    const user = generateUser();
    const account = generateAccount(user);
    userModel.create(user);
    accountModel.create(account);
}