import { userExists as findUser } from "../auth/auth.repository.js";
import {
    newEvent as insertEvent,
    eventExists as findEvent,
    getAllEvents as findAllEvents,
    getEvent as findEventById,
    updateEventRepo,
    deleteEventRepo
} from "./event.repository.js";


export async function createEvent(data) {
   try{
     const check = findEvent(data.event_id,data.organizer_id);
    if(!check) {
        throw new Error("Event already exists")
    }
    const createdEvent = await insertEvent(data);
    return createdEvent;
   }catch(err){
    throw new Error("ERR FROM EVENT SERVICE");
   }

}

export async function getAllEvents(organizer_id) {
    const existingUser = await findUser(organizer_id);
    if(!existingUser) {
        throw new Error("User does not exists")
    }
    const allEvents = await findAllEvents(organizer_id);
    return allEvents;
}

export async function getEvent(event_id) {
    const event = await findEventById(event_id);
    if(!event){
        throw new Error("Event does not exists")
    }
    return event;
}

export async function updateEventService(data) {
    const updatedEvent = await updateEventRepo(data);
    if(!updatedEvent.current_status) {
        throw new Error("Event does not exists ");
    }

    if(!updatedEvent.updated_row) {
        throw new Error(`Event status is invalid to update : ${updatedEvent.current_status}`);
    }

    return updatedEvent;
}

export async function deleteEventService(event_id, organizer_id) {
    const deletedEvent = await deleteEventRepo(event_id, organizer_id);
    if (!deletedEvent?.existing_event_id) {
        throw new Error("Event does not exist");
    }

    if (!deletedEvent.deleted_event_id) {
        throw new Error("Event could not be deleted");
    }

    return deletedEvent.deleted_event_id;
}