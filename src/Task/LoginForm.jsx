import { useState } from "react";

function LoginForm() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
  return (
    <form onSubmit={(e) => {
        e.preventDefault();
        console.log(email);
        console.log(password);
        
        
    }}>
      <h2>Login</h2>

      <input type="email" 
      placeholder="Enter your email"
      value={email}
      onChange={(e) => {
        setEmail(e.target.value)
      }}></input>
      
      <br /> <br />
      <input type="password" 
      placeholder="Enter your password"
      value={password}
      onChange={(e) => {
        setPassword(e.target.value)
      }}></input>
      <br />
      <br />
      <button>Login</button>
    </form>
  );
}

export default LoginForm;
