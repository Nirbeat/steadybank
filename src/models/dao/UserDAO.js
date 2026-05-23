import { userModel } from "../user.model.js";

class UserDAO {
    async getAll() {
        return await userModel.find({});
    }

    async getByEmail(email) {
        return await userModel.findOne({ email }).populate("account");
    }

    async create(user) {
        return await userModel.create(user);
    }
}

export default new UserDAO();