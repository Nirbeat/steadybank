import { accountModel } from "../account.model.js";

class AccountDAO {
    async getByNumber(accountNumber) {
        return await accountModel.findOne({ number: accountNumber });
    }

    async create(account) {
        return await accountModel.create(account);
    }

    async setTransaction(from, to, amount) {
        return await accountModel.bulkWrite([
            {
                updateOne: {
                    filter: { number: from },
                    update: { $inc: { balance: -amount } }
                }
            },
            {
                updateOne: {
                    filter: { number: to },
                    update: { $inc: { balance: amount } }
                }
            }
        ]);
    }
}

export default new AccountDAO();