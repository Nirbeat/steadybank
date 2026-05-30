import { connect } from "mongoose";
import { env } from "./env.js"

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