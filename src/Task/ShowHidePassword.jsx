import {useState} from "react";

export default function ShowHidePassword() {
  const [showPassword , setShowPassword] = useState(false);

  return (
	<div>
	  <input
      type = {showPassword ? "text" : "password"}
      placeholder = "Enter Password"
      />

      <button
      onClick={() =>setShowPassword(!showPassword)}  // here it will become true 
      >
        {showPassword ? "Hide" : "Show"}    
      </button>
	</div>
  );
}

// Toggle means switching between two states repeatedly.