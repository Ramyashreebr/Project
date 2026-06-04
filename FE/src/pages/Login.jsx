import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {

    try {

      const response = await API.post(
        "/users/login",
        {
          email,
          password
        }
      );

      console.log(response.data);

      // store token
      localStorage.setItem(
        "token",
        response.data.token
      );

      alert("Login Successful");

      // ✅ redirect after login
      navigate("/profile");

    } catch (error) {

      console.log(error);

      alert("Login Failed");
    }
  };

  return (

    <div>

      <h1>Login</h1>

      <input
        type="email"
        placeholder="Enter email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Enter password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={handleLogin}>
        Login
      </button>

    </div>
  );
}

export default Login;