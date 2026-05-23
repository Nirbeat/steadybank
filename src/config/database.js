import { connect } from "mongoose";
import { env } from "./env.js"

// export async function dbConnect() {
//     return await connect(env.MONGO_URI);
// }

class MongoSingleton {

    static #instance;
    constructor() {
        connect(env.MONGO_URI);
    }
    static getInstance() {
        if (!this.#instance) {
            this.#instance = new MongoSingleton();
            console.log("Conectado a db");
        } else {
            console.log("ya estaba conectado a db");
        }
        return this.#instance;
    }
}

export default MongoSingleton;