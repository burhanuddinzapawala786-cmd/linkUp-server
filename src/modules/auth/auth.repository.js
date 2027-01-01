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

export async function findSession({ user_id, refreshToken }) {
  try {
    const result = await pool.query(
      `SELECT session_id, user_id, ip, created_at, revoked
       FROM sessions
       WHERE refresh_token = $1
         AND user_id = $2
         AND revoked = false`,
      [refreshToken, user_id]
    );
    return result.rows[0] ?? null;
  } catch (err) {
    throw new Error(`findSession failed: ${err.message}`, { cause: err });
  }
}

export async function createSession({ user_id, refreshToken, ip }) {
  try {
    const result = await pool.query(
      `INSERT INTO sessions (user_id, refresh_token, ip)
       VALUES ($1, $2, $3)
       RETURNING session_id, user_id, ip, created_at`,
      [user_id, refreshToken, ip]
    );
    return result.rows[0];
  } catch (err) {
    throw new Error(`createSession failed: ${err.message}`, { cause: err });
  }
}

export async function inValidateOneSession({ refreshToken }) {
  try {
    const result = await pool.query(
      `DELETE FROM sessions
       WHERE refresh_token = $1
       RETURNING session_id`,
      [refreshToken]
    );
    return result.rows[0] ?? null;
  } catch (err) {
    throw new Error(`inValidateOneSession failed: ${err.message}`, { cause: err });
  }
}

export async function inValidateAllSession({ user_id }) {
  try {
    const result = await pool.query(
      `DELETE FROM sessions
       WHERE user_id = $1`,
      [user_id]
    );
    return { deletedCount: result.rowCount };
  } catch (err) {
    throw new Error(`inValidateAllSession failed: ${err.message}`, { cause: err });
  }
}

export async function userExists(user_id) {
    const results = await pool.query(
            `SELECT * FROM users 
            WHERE user_id = $1 `,[user_id]
    )
    return results.rows[0] || null;
}