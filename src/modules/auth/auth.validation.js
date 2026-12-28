import {z} from 'zod'

export const signupSchema = z.object({
    email:z.email(),
    password:z.string().min(8),
    user_type:z.enum([
        "participant" , "organizer" , "mentor"
    ]),
    linkedin_url:z.url()
})

export const loginSchema = z.object({
    email:z.email(),
    password:z.string().min(8),
})