import {useState} from "react";
import {useRef} from "react";

function RenderCounter() {
    const [count, setCount] = useState(0);
    const renderCount = useRef(1)    // const renderCount = {
    //                                                    current : 0 }

    console.log(renderCount)

    return(
        <div>
            <h2>Count {count}</h2>

            <button onClick = { ()=>renderCount.current = renderCount.current +1}>
                Increment Count
            </button>
        </div>
    )
}

export default RenderCounter;

// useRef Revision (Interview)
// Stores a reference or mutable value.
// Does not trigger a re-render.
// ref={inputRef} connects the ref to an HTML element.
// Access the element using inputRef.current.
// Common methods:
// focus()
// blur()
// select()
// value
// scrollIntoView()
// Difference:
// useState → updates UI + re-renders.
// useRef → stores value without re-rendering.