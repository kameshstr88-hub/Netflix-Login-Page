import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [isLogin, setIsLogin] = useState(true);

  const handleSubmit = async () => {

    if (isLogin) {
      // LOGIN
      try {
        const res = await axios.post("http://localhost:5000/login", {
          email: email,
          password: password,
        });

        setMsg(res.data.message);

        if (res.data.success) {
          localStorage.setItem("isLoggedIn", "true");

          setTimeout(() => {
            navigate("/dashboard");
          }, 1000);
        }

      } catch (error) {
        setMsg("Server Error ❌");
      }

    } else {
      // SIGNUP
      try {
        const res = await axios.post("http://localhost:5000/signup", {
          email: email,
          password: password,
        });

        setMsg(res.data.message);

      } catch (error) {
        setMsg("Server Error ❌");
      }
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-black text-white">

      <div className="bg-black/80 p-10 rounded w-[380px]">

        <h2 className="text-3xl font-bold mb-6">
          {isLogin ? "Sign In" : "Sign Up"}
        </h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 mb-4 bg-gray-800 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-6 bg-gray-800 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleSubmit}
          className="w-full bg-red-600 py-3 rounded"
        >
          {isLogin ? "Sign In" : "Sign Up"}
        </button>

        <p className="mt-4 text-center">{msg}</p>

        <p
          className="mt-4 text-center text-sm cursor-pointer text-gray-400"
          onClick={() => {
            setIsLogin(!isLogin);
            setMsg("");
          }}
        >
          {isLogin
            ? "New user? Sign up here"
            : "Already have account? Sign in"}
        </p>

      </div>
    </div>
  );
}

export default Login;