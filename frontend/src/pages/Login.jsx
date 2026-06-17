import axios from "axios";
import { useState } from "react";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
const res = await axios.post(
  "http://localhost:5000/login",
  {
    email: "admin@sentinelai.com",
    password: "admin123",
  }
);

console.log(res.data);
alert(res.data);

      if (res.data === "Login Success") {
        onLogin();
      } else {
        alert("Invalid Credentials");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex justify-center items-center">
      <div className="bg-slate-900 p-8 rounded-xl border border-cyan-500 w-96">

        <h1 className="text-3xl text-cyan-400 font-bold mb-6 text-center">
          SentinelAI Login
        </h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 mb-4 rounded bg-slate-800 text-white"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 mb-6 rounded bg-slate-800 text-white"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-cyan-500 hover:bg-cyan-400 text-black p-3 rounded font-bold"
        >
          Login
        </button>

      </div>
    </div>
  );
}

export default Login;