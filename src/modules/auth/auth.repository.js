import { pool } from "../../config/database.js";




export async function signUpRepo(data) {
   try{
     const {email,password,user_type,college,linkedin_url} = data;
    const result = await pool.query(
        `INSERT INTO users (email,password,user_type,college,linkedin_url)
        VALUES ($1 , $2 , $3 , $4 , $5)
        RETURNING user_id , user_type , email`,
        [email,password,user_type,college,linkedin_url]
    );
    return result.rows[0] || null;
   }catch(err) {
    throw new Error("ERROR FROM REPO SIGNUP" , err);
   }
}


export async function findByEmail(email) {
    try{
        const result = await pool.query(
            `SELECT * FROM users
             WHERE email = $1
            `,[email]
        )
        return result.rows[0] || null;
    }catch(err) {
    throw new Error("ERROR FROM REPO findByEmail" , err);
    }
}