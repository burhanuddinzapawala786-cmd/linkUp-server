import { Pool } from "pg";
import "dotenv/config";
console.log(process.env.DB_NAME)
export const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,

    max: 5
});

export async function DbCoonection() {
    const result = await pool.query("SELECT NOW()");
    console.log(result);
    console.log("DB CONNECTION SUCCESSFULL");
}

