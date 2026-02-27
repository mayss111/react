import { useNavigate } from "react-router-dom"
export default function Home() {
    const navigate = useNavigate()
    return (
        <div className="text-center a-5">
        <h1>Home</h1>
        <p>Welcome to the home page!</p>
        <a href="/events" className="btn btn-primary">Event List </a> 
        {/*href est une balise qui permet de naviguer vers une autre page*/}
        <button className="btn btn-primary" onClick={() => navigate("/events")}>Go to Events</button>
        {/*navigate est une fonction qui permet de naviguer vers une autre page*/}
        </div>

    )
}