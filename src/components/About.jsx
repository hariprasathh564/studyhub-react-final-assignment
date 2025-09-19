import { Link } from "react-router-dom";
import "./About.css";

export default function About() {
  return (
    <>
    <div className="body">
      <h1>Why StudyHub?</h1>
      <p className="sub"> Designed with educators and administrators in mind </p>
       
      <div className="div1">
        <h2>Project Implementation</h2>

        <div className="div2">
          <div>
            <h3>Core Features </h3>
            <ul>
              <li>Home page with navigation and stats</li>
              <li>Student list with CRUD operations</li>
              <li>Add/Edit student forms with validation</li>
              <li>Search and filter functionality</li>
              <li>Delete with confirmation</li>
              <li>Responsive design</li>
            </ul>
          </div>

          <div>
            <h3>Technical Implementation </h3>
            <ul>
              <li>React Router DOM for navigation</li>
              <li>Context API for state management</li>
              <li>Custom hook (useStudentAPI)</li>
              <li>Mock API with loading states</li>
              <li>Error handling</li>
              <li>Form validation</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="TwoButtons">
        <p>Ready to explore the system?</p>
        <Link to="/Students">
          <button className="primary"> View Students</button>
        </Link>
        <Link to="/AddStudent">
          <button className="secondary">➕ Add Student</button>
        </Link>
      </div>
    </div>
    </>
  );
}
