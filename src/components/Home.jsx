import "./Home.css"
import { Link } from "react-router-dom"; 
export default function Home(){
    return(
        <>
        <div className="back">

        <h1>Welcome to StudyHub</h1>
        <p>Your comprehensive student management system for tracking <br/>
        progress, managing courses, and building educational excellence.</p>

        <Link to="/Students"><button>view All Students</button></Link>
        <Link to="/AddStudent"><button>Add New Student</button></Link>   

   </div>
    <div className="SecDev">
    <h1>Quick Actions</h1>

         <div className="EachBox">

        <div className="boxes">
            <h2>Manage Students</h2>
            <p>View, search, and manage all student records in one place.</p>
            <Link to="/Students"><button>View Students</button></Link>
        </div>

        <div className="boxes">
            <h2>Add New Student</h2>
            <p>Register new students with comprehensive profile information.</p>
            <Link to="/AddStudent"><button>Add Student</button></Link>
        </div>

        <div className="boxes">
            <h2>Course Analytics</h2>
            <p>Track course enrollment and student performance metrics</p>
            <Link to="/About"><button>Learn More</button></Link>
        </div>     
        </div>
        </div>   
        </>
    )
}