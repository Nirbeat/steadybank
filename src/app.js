import express from 'express';
import sessionRouter from "./routes/session.router.js"
import accountRouter from "./routes/account.router.js"
import MongoSingleton from './config/database.js';
const app = express();

app.use("/api/session", sessionRouter);
app.use("/api/accounts", accountRouter);

app.listen(3000, () => {
    console.log('Server running on port 3000');
    MongoSingleton.getInstance();
})
