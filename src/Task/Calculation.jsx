import {useState , useMemo , useCallback} from "react"

function Calculation () {
    const [count , setCount] = useState(1)
    const [name , setName] = useState("")

    function calculateSquare(num) {
       console.log("Calculating...");
       return num * num;
    }

    const sayHello = useCallback(() => {
    console.log("Hello");
}, []);

    const square = useMemo(() => {
        return calculateSquare(count)
    },[count]) // Exactly like useEffect. It tells React: "This calculation depends on count."





    return (
        <div>
            <h2>Count {count}</h2>
            <h2>Square {square}</h2>

            <button onClick = { ()=>setCount(count + 1)}>
                +
                </button>
                <br /><br />
                <input
                    type="text"
                    placeholder= "Enter Name"
                    value={name}
                    onChange={(e)=>setName(e.target.value)}
                />
        </div>
    )
} 

export default Calculation;

// useMemo is a React hook that memoizes the result of a computation to avoid unnecessary recalculations. 
// The cached value is recomputed only when one of its dependencies changes.


// useCallback React will reuse the same function object as long as the dependencies don't change. 
// If any dependency changes, React creates a new function object and stores that instead.