import {z} from "zod";
export const eventValidationSchema = z.object({
    organizer_id : z.uuid(),
    starts_at:z.coerce.date(),
    ends_at:z.coerce.date(),
    name:z.string(),
    college:z.string().nullable(),
    join_token:z.string(),
    join_token_exp:z.coerce.date(),
    max_participants:z.number(),
    max_mentors:z.number(),
    status:z.enum(["draft","live","ended"]).optional(),
    created_at:z.coerce.date().optional()
})