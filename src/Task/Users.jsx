import { useEffect } from "react";
import { useState } from "react";

function Users() {
    // const [count , setCount] = useState(0);
    const [users, setUsers] = useState([]);

   useEffect(() => {

    setTimeout(() => {

        setUsers(["Jugal", "Rahul", "Amit"]);

    }, 2000);

}, []);

  //useEffect is a React hook that executes side-effect code after a component renders. 
  // It can be configured to run on every render, only once, or whenever specified dependencies change.

    // The dependency array tells React when to re-run the useEffect function.

    return (
        <>
            <h1>Users</h1>
            {users.map((user) => (
                <p>{user}</p>
            ))}
            {/* <button onClick={() => {
                setCount(count+1)
            }}>+</button>
            <button onClick={() => {
                if(count > 0) {
                  setCount(count-1)
                }
                
            }}>-</button> */}
        </>
    );
}
export default Users;

// useEffect
// Simple Definition

// useEffect is a React hook used to perform side effects after a component renders.

// Examples of side effects:

// API calls
// Timers (setTimeout, setInterval)
// Event listeners
// Updating the document title