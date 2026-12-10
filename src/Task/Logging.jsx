import {useState} from "react";

function Logging() {
   const [logStatus , setLogStatus] = useState(false)
   console.log(logStatus)

   return (

    <div>
       {logStatus && <h2>Welcome Jugal</h2>} 
       {console.log(logStatus)}
        <p>{logStatus ? "You are Logged in " : "Enter Your Details To Enter"} </p>
        <input type="text" placeholder="Enter Your Name" />

        <button onClick={() =>setLogStatus(!logStatus)}>
            
            {logStatus ? "Logout" : "Login "}
        </button>
    </div>

   )
}

export default Logging;

// Toggle means switching between two states repeatedly.


// Conditional Rendering is the process of rendering different UI elements or components based on a condition. 
// In React, it is commonly implemented using the ternary operator (? :), logical AND (&&), or if statements.
