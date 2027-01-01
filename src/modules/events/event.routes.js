import app from "../../app.js";
import express from "express";
import { authorize } from "../../middleware/authorize.js";
import { authenticate } from "../../middleware/authenticate.js";
import { createEvent, deleteEvent, getEvents } from "./event.controller.js";
import { validate } from "../../middleware/validate.js";
import { eventValidationSchema } from "./event.validation.js";
import { getEvent } from "./event.controller.js";
import { updateEvent } from "./event.controller.js";


export const router = express.Router();

router.post("/events" ,authenticate, authorize(["organizer"]) , validate(eventValidationSchema),  createEvent);
router.get("/events" ,authenticate, authorize(["organizer"]) ,getEvents);
router.get("/event/:id" ,getEvent);
router.patch("/event/:id" ,authenticate, authorize(["organizer"]) , validate(eventValidationSchema),updateEvent);
router.delete("/events/:id", authenticate, authorize("organizer"), deleteEvent);


//stats for a event to be made after membership and recommendations is done
export default router;
