import { pool } from "../../config/database.js";

export async function newEvent(data) {
    const {organizer_id , ends_at , starts_at , name , college , join_token_exp , max_participants , max_mentors  } = data;
    const results = await pool.query(
        `INSERT INTO events (organizer_id , ends_at , starts_at , name , college , join_token , join_token_exp , max_participants , max_mentors)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
         WHERE organizer_id = $10
         RETURNING event_id,join_token,join_token_exp
        `,[organizer_id , ends_at , starts_at , name , college  , join_token_exp , max_participants , max_mentors , organizer_id]
    );
    return results.rows[0] || null;
}


export async function eventExists(event_id , organizer_id) {
    const results = await pool.query(
            `SELECT * FROM events 
            WHERE event_id = $1 AND organizer_id = $2
            RETURNING *`,[event_id,organizer_id]
    )
    return results.rows[0] || null;
}

export async function getEvent(event_id) {
    const results = await pool.query(
            `SELECT * FROM events 
            WHERE event_id = $1
            RETURNING *
            `,[event_id]
    )
    return results.rows[0] || null;
}



export async function getAllEvents(organizer_id) {
    const results = await pool.query(
        `SELECT * FORM events
        WHERE organizer_id = $1
        RETURNING *
        `,[organizer_id]
    )

    return results.rows[0];
}

//CTE :
export async function updateEventRepo(data) {
    const {event_id,name , ends_at , organizer_id , status} = data;
    const results = await pool.query(`
  WITH existing_event AS (
    SELECT status
    FROM events
    WHERE id = $1 AND organizer_id = $2
),
updated_event AS (
    UPDATE events
    SET name = $3,
        ends_at = $4,
        status = $5
    WHERE id = $1
      AND organizer_id = $2
      AND status = 'draft'
    RETURNING *
)
SELECT
    (SELECT status FROM existing_event) AS current_status,
    (SELECT row_to_json(updated_event.*) FROM updated_event) AS updated_row
        `,[event_id,organizer_id,name,ends_at,status]
    );

    return results.rows[0];
}

export async function deleteEventRepo(event_id, organizer_id) {
    const results = await pool.query(
        `WITH existing_event AS (
            SELECT event_id
            FROM events
            WHERE event_id = $1 AND organizer_id = $2
        ),
        deleted_event AS (
            DELETE FROM events
            WHERE event_id = $1 AND organizer_id = $2
            RETURNING event_id
        )
        SELECT
            (SELECT event_id FROM existing_event) AS existing_event_id,
            (SELECT event_id FROM deleted_event) AS deleted_event_id`,
        [event_id, organizer_id]
    );

    return results.rows[0] || null;
}