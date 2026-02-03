import { useState, useContext } from "react";
import UserContext from "../Context/Usecontext";

function Login() {
  const [username, setusername] = useState("");
  const [password, setPassword] = useState("");

  const { setUser } = useContext(UserContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    setUser({ username, password });
  };

  return (
    <div>
      <h2>Login</h2>
      <input
        className="border py-1 mr-2"
        type="text"
        placeholder="UserName"
        value={username}
        onChange={(e) => setusername(e.target.value)}
      />
      <input
        className="border py-1 mr-1"
        type="text"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button
        className="border w-25 rounded-2xl px-4 py-1  hover:bg-red-500 hover:border-0"
        onClick={handleSubmit}
      >
        Submit
      </button>
    </div>
  );
}

export default Login;
