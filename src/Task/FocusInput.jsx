import {useRef} from "react";

function FocusInput () {
    const inputRef = useRef(null);
    // this means basically const inputRef = {
    //                                    current : null
    //                                         }

    //then after <input ref={inputRef}/>  this line current : input (HTML element)
    // then button onClick = {() => inputRef.HTMLElement.focus()} 

    function handleClick() {
        inputRef.current.focus()
        inputRef.current.value = "Hello Jugal";
    }

    return (
        <div>
            <input ref={inputRef}/>      
            <button onClick = {handleClick}>
                Focus Input
            </button>
        </div>
    )
}

export default FocusInput;

// useRef creates a reference object whose current property points to a DOM element
//  (or stores a mutable value). Updating current does not trigger a re-render.