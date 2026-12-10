import {useNavigate} from "react-router-dom";

function AHome() {
    const navigate = useNavigate();

    function handleClick() {
        navigate("/students");
    }

    return (
        <div>
              <h2>Home Page</h2>
              <button onClick={handleClick}>Go to Students Page</button>
        </div>
    )
}

export default AHome