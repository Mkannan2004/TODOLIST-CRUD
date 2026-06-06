import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../API";
import "../App.css";
import Swal from "sweetalert2";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");

  const navigate = useNavigate();


  const validate = () => {
    if (!email || !password) {
      Swal.fire("Error", "Email & Password required", "error");
      return false;
    }

    if (!isLogin && !name) {
      Swal.fire("Error", "Name required", "error");
      return false;
    }

    if (!email.includes("@")) {
      Swal.fire("Error", "Enter valid email", "error");
      return false;
    }

    if (password.length < 6) {
      Swal.fire("Error", "Password must be 6+ characters", "error");
      return false;
    }

    return true;
  };


  const login = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      const res = await api.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);

      Swal.fire({
        icon: "success",
        title: "Login Successful",
        text: "Welcome back!",
      });

      navigate("/todo");
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: err.response?.data?.message || "Check credentials",
      });
    }
  };


  const register = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      await api.post("/auth/register", {
        name,
        email,
        password,
      });

      Swal.fire({
        icon: "success",
        title: "Registration Successful",
        text: "Now you can login!",
      });

      setIsLogin(true);
      setName("");
      setEmail("");
      setPassword("");

    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Registration Failed",
        text: err.response?.data?.message || "Server error",
      });
    }
  };


  const handleSubmit = (e) => {
    if (isLogin) {
      login(e);
    } else {
      register(e);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Todo App</h1>
        <h2>{isLogin ? "Login" : "Register"}</h2>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">
            {isLogin ? "Login" : "Register"}
          </button>
        </form>

        <p className="footer-text">
          {isLogin ? "Don't have an account?" : "Already have an account?"}

          <span
            className="switch-link"
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? " Register" : " Login"}
          </span>
        </p>
      </div>
    </div>
  );
}