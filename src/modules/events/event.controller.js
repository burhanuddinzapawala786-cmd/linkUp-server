import { getAllEvents } from "./event.service.js";
import { createEvent as createEventService } from "./event.service.js";
import { getEvent as getEventService } from "./event.service.js";
import { deleteEventService, updateEventService } from "./event.service.js";

export async function createEvent(req,res) {
   req.body = {
    ...req.body,
    join_token_exp:req.body.ends_at
   }
   let newEvent = await createEventService(req.body);
   const eventId = newEvent.event_id;
   newEvent = {
    ...newEvent,
    join_token:`${process.env.FRONTEND_URL}/join/${eventId}`
   }

    return res.status(200).json({
        newEvent:newEvent,
        message:"Event create successfully"
    })
    
}

export async function getEvents(req,res) {
    const organizer_id = req.body?.organizer_id;
    const events = await getAllEvents(organizer_id);
    return res.status(200).json({
        allEvents:events,
        message:"All events!"
    })
}

export async function getEvent(req,res) {
    const event_id = req.body?.event_id;
    let event = await getEventService(event_id);
    event.join_token = `${process.env.FRONTEND_URL}/join/${event_id}`;
    return res.status(200).json({
       event:event,
       message:"Event data sent"
    })
}

export async function updateEvent(req,res) {
    const data = req.body;
    const updatedEvent = await updateEventService(data);
    return res.status(200).json({
        event:updatedEvent,
        message:"Event Updated"
    })
}

export async function deleteEvent(req, res) {
    const deletedEventId = await deleteEventService(req.params.id, req.user.id);
    return res.status(200).json({
        event_id: deletedEventId,
        message: "Event deleted"
    });
}