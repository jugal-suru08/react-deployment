import AssignmentPractice from "./Task/AssignmentPractice.jsx";
// import Counter from "./Task/counter";
// import UserInput from "./Task/UserInput";
// import LoginForm from "./Task/LoginForm";
// import Users from "./Task/Users";
// import UserCard from "./Task/UserCard";
// import ShowHidePassword from "./Task/ShowHidePassword";
// import Logging from "./Task/Logging";
// import FocusInput from "./Task/FocusInput";
// import RenderCounter from "./Task/RenderCounter";
// import Calculatation from "./Task/Calculation";
// import ShoppingCart from "./Task/ShoppingCart"

// function App() {
//   const name = "Jugal";
//   return(
//   <Counter />,
//   <UserInput />,
//   <LoginForm />,
//   <Users />,
//   <UserCard name={name} age={24} />,
//   <ShowHidePassword />,
//   <Logging />,
//   <FocusInput />,
//   <RenderCounter />,
//   <Calculatation />,
//   <ShoppingCart />


//    );
// }

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import AHome from "./Task/AHome";
import AStudents from "./Task/AStudents";
import AStudentDetails from "./Task/AStudentDetails";

function App() {
    return (
        <BrowserRouter>

            <nav>
                <Link to="/">Home</Link>{" | "}
                <Link to="/students">Students</Link>
            </nav>

            <Routes>

                <Route
                    path="/"
                    element={<AHome />}
                />

                <Route
                    path="/students"
                    element={<AStudents />}
                />

                <Route
                    path="/students/:id"
                    element={<AStudentDetails />}
                />

                <Route
                    path = "/assignment"
                    element={<AssignmentPractice />}
                />

            </Routes>

        </BrowserRouter>
    );
}

export default App;
