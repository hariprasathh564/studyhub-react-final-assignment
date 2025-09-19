import { Link } from "react-router-dom"
import "./Navbar.css" 

export default function Navbar(){
     return(
        <nav>
            <ul>
                <li className="navli"><Link to = "/">Home</Link></li>
                <li className="navli"><Link to ="/Students">students</Link></li>
                <li className="navli"><Link to ="/Addstudent">addstudents</Link></li>
                <li className="navli"><Link to ="/About">About</Link></li>
            </ul>
        </nav>
    )
} 