import { useState } from "react";
import { motion } from "framer-motion";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Layout } from "./Layout";
import { useNavigate } from "react-router-dom";

export default function Organiser() {
  const navigate = useNavigate();
  const [passShow, setPassShow] = useState(false);
  const [isSignup, setIsSignup] = useState(false);
  const [Name, setName] = useState("");
  const [Username, setUsername] = useState(""); 
  const [Password, setPassword] = useState("");
  const [ConfirmPassword, setConfirmPassword] = useState("");

  

    function OrganiserHandler(e)  {
      e.preventDefault();
      console.log("Organiser clicked");
      console.log("Name:", Name);
      if(Password !== ConfirmPassword) {
        console.log("Passwords do not match!");
        alert("Passwords do not match!");
        return;
      }
      console.log("Username:", Username);
      console.log("Password:", Password);
      console.log("Confirm Password:", ConfirmPassword);

    }

  function IsignupHandler() {
    setIsSignup(!isSignup);
    setName("");
    setUsername("");
    setPassword("");
    setConfirmPassword("");
  }

  return (
    <Layout>
      <motion.div
        key={isSignup}
        initial={{ x: 80, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="backdrop-blur-md bg-white/80 p-10 rounded-xl shadow-xl w-96"
      >
        <h2 className="text-3xl font-bold mb-6 text-center">
          {isSignup ? "Organiser Signup 🎉" : "Organiser Login 💕"}
        </h2>

        {/* SIGNUP ONLY FIELD */}
        {isSignup && (
          <input
            placeholder="Full Name"
            className="w-full border p-3 mb-3 rounded-lg outline-none focus:ring-2 focus:ring-pink-400"
            value={Name}
            onChange={(e) => setName(e.target.value)}
          />
        )}

        {/* EMAIL */}
        <input
          placeholder="Username"
          className="w-full border p-3 mb-3 rounded-lg outline-none focus:ring-2 focus:ring-pink-400"
          value={Username}
          onChange={(e) => setUsername(e.target.value)}
        />

        {/* PASSWORD */}
        <div className="flex gap-2 mb-3">
          <input
            type={passShow ? "text" : "password"}
            placeholder="Password"
            className="w-full border p-3 rounded-lg outline-none focus:ring-2 focus:ring-pink-400"
            value={Password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            onClick={() => setPassShow(!passShow)}
            className="px-4 bg-gray-200 rounded-lg"
          >
            {passShow ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div> 

        {/* CONFIRM PASSWORD - SIGNUP ONLY */}
        {isSignup && (
        <div className="flex gap-2 mb-3">
          <input
            type={passShow ? "text" : "password"}
            placeholder=" Confirm Password"
            className="w-full border p-3 rounded-lg outline-none focus:ring-2 focus:ring-pink-400"
            value={ConfirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          <button
            onClick={() => setPassShow(!passShow)}
            className="px-4 bg-gray-200 rounded-lg"
          >
            {passShow ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>
        )}

        {/* BUTTON */}
        <button className="w-full bg-linear-to-r from-pink-500 to-rose-500 text-white p-3 rounded-lg hover:scale-105 transition  active:scale-95"  
        onClick={OrganiserHandler}>
          {isSignup ? "Create Account" : "Login"}
        </button>

        {/* TOGGLE */}
        <button
          onClick={IsignupHandler}
          className="text-center mt-4 text-pink-600 font-semibold cursor-pointer"
        >
          {isSignup
            ? "Already have an account? Login"
            : "New organiser? Signup here"}
        </button>
        <button className=" mt-2 font-bold text-red-600 p-3 rounded-lg hover:cursor-pointer hover:text-red-900 transition text-start"
        onClick={() => navigate("/")}>User Login</button>
      </motion.div>
    </Layout>
  );
}
