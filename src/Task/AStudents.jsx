import { Link } from "react-router-dom";
import {useState , useEffect} from "react";
function AStudents() {

   const [students , setStudents] = useState([])

   useEffect (() => {
       console.log("Fetching Students...");

       setTimeout(() => {
        setStudents([
             {
                    id: 1,
                    name: "Jugal"
                },
                {
                    id: 2,
                    name: "Rahul"
                },
                {
                    id: 3,
                    name: "Amit"
                }
            
        ])
       },2000)
   })

    return (
        <div>
            <h2>Students Page</h2>
            {students.map((stud)=>(
                <div key={stud.id}>
                <h3>{stud.name}</h3>
                <Link to={`/students/${stud.id}`}>View Details</Link>

                 </div>
            ))}
        </div>
    )
}
export default AStudents;