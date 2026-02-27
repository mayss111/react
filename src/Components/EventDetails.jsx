import { useParams } from "react-router-dom";
import events from "../events";
const EventDetails = () => {
    const {name} = useParams();
    const event=events.find(event => event.name === name);
    if (!event) {
        return <h1>Event not found</h1>
    }
    return (
        <div>
            <h1> Event Details for {event.name}</h1>
            { event &&(<div>
                <p>{event.description}</p>
            <p>{event.price}</p>
            </div>) }
        </div>
    )
}

export default EventDetails;