import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "../styles/login.css";

function Login() {

  const navigate = useNavigate();

  const [userId, setUserId] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {

    if (
      userId === "101" &&
      username === "Tanvi" &&
      password === "user1"
    ) {

      localStorage.setItem(
        "user",
        JSON.stringify({
          userId: 101,
          username: "Tanvi",
          role: "user"
        })
      );

      navigate("/dashboard");

      return;
    }

    if (
      userId === "201" &&
      username === "admin" &&
      password === "admin"
    ) {

      localStorage.setItem(
        "user",
        JSON.stringify({
          userId: 201,
          username: "admin",
          role: "admin"
        })
      );

      navigate("/dashboard");

      return;
    }

    alert("Invalid Credentials");
  };

  return (
    <div className="login-container">

      <div className="login-card">

        <h1>Product Review System</h1>

        <input
          type="text"
          placeholder="User ID"
          value={userId}
          onChange={(e) =>
            setUserId(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) =>
            setUsername(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button onClick={handleLogin}>
          Login
        </button>

      </div>

    </div>
  );
}

export default Login;