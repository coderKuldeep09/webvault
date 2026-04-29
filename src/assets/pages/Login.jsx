import { useState } from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router-dom";
import { Layout } from "./Layout";
import { useNavigate } from "react-router-dom";


export default function Auth() {
  const [passShow, setPassShow] = useState(false);
  const [Name, setName] = useState("");
  const [Username, setUsername] = useState("");
  const [Password, setPassword] = useState("");

  function loginHandler(e) {
    e.preventDefault();
    console.log("Login clicked");
    console.log("Name:", Name);
    console.log("Username:", Username);
    console.log("Password:", Password);

  }
  
 
  return (
   
    <Layout>
      {/* RIGHT SIDE - LOGIN */}
      <div >
        <motion.div
          initial={{ x: 0, opacity: 1 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 3 }}
          className="backdrop-blur-md bg-white/80 p-10 rounded-xl shadow-xl w-96"
        >
          <h2 className="text-3xl font-bold mb-6 text-center">
            User Login 💕
          </h2>
          {/* NAME */}
           <input
            placeholder="Name"
            className="w-full border p-3 mb-3 rounded-lg outline-none focus:ring-2 focus:ring-pink-400"
            value={Name}
            onChange={(e) => setName(e.target.value)}
          />

          {/* USERNAME */}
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
              className="px-4 bg-gray-200 rounded-lg hover:cursor-pointer"
            >
              {passShow ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          {/* LOGIN BUTTON */}
          <button className="w-full bg-linear-to-r from-pink-500 to-rose-500 text-white p-3 rounded-lg hover:scale-105 hover:shadow-lg transition hover:cursor-pointer active:scale-95"
          onClick={loginHandler}>
            Login
          </button>
          <Link to="/organiser">
             <button className="w-full justify-center mt-4 flex text-center  text-red-600 font-bold hover:text-red-700  hover:cursor-pointer transition">
               Are you an Organiser? 
             </button>
          </Link>

        </motion.div>
      </div>
      </Layout>
    
  );
}
