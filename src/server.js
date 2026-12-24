import app from "./app.js";
import { DbCoonection } from "./config/database.js";

async function startServer() {
    await DbCoonection();
    app.listen(3000, () => {
        console.log("DB CONNECTED AND SERVER RUNNING ON 3000");
    });
}

startServer().catch((err) => {
    console.error("ERROR IN APP.JS:", err);
    process.exitCode = 1;
});