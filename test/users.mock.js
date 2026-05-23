import { faker } from "@faker-js/faker";

export function generateAccount(user) {
    return {
        number: faker.finance.accountNumber(),
        balance: faker.number.int({ min: 5000, max: 35000 }),
        _id: user.account
    }
}

export function generateUser() {

    return {
        email: faker.internet.email(),
        password: faker.internet.password(),
        account: faker.database.mongodbObjectId()
    }
}
