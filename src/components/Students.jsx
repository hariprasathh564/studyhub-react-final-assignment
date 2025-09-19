import { Link } from "react-router-dom";
export default function Students(){
    return(
        <>
        <h1>This page is not available at the moment. </h1> 
        <Link to="/AddStudent">
          <button className="secondary">go to AddStudent page</button>
        </Link>      
        </>
    )
};