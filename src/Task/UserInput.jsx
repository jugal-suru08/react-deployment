import { useState } from "react";

function UserInput() {
  const [name, setName] = useState("");
  const [lastName, setLastName] = useState("");
  return (
    <>
      <h1>User Input</h1>

      <p>
        Hello {name} {lastName}{" "}
      </p>

      <input
        type="text"
        value={name}
        placeholder="Enter your Name"
        onChange={(e) => {
          setName(e.target.value);
        }}
      ></input>

      <input
        type="text"
        value={lastName}
        placeholder="Enter Last Name"
        onChange={(e) => {
          setLastName(e.target.value);
        }}
      ></input>
    </>
  );
}

export default UserInput;
