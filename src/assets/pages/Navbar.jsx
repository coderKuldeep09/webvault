import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const [dateTime, setDateTime] = useState("");
  const [locationName, setLocationName] = useState("Detecting...");
  const navigate = useNavigate();

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const { latitude, longitude } = pos.coords;
          try {
            const res = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
            );
            const data = await res.json();
            setLocationName(
              data.address.city ||
                data.address.town ||
                data.address.village ||
                data.address.county ||
                "Unknown"
            );
          } catch {
            setLocationName("Location Error");
          }
        },
        () => setLocationName("Denied")
      );
    }

    const interval = setInterval(() => {
      const now = new Date();
      setDateTime(
        now.toLocaleString("en-IN", {
          dateStyle: "medium",
          timeStyle: "medium",
        })
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const logout = () => {
    localStorage.removeItem("role");
    navigate("/");
  };

  const role = localStorage.getItem("role");

  return (
    <nav className="fixed top-0 w-full h-14 bg-white/40 backdrop-blur-md shadow z-50 flex justify-between items-center px-6">
      <button className="hover:cursor-pointer"
      onClick={()=>{navigate("/")}}>
        <h1 className="text-xl font-bold text-pink-600">WedVault 💍</h1>
      </button> 

      <div className="text-xs text-right">
        <div>{locationName}, {}</div>
        <div>{dateTime}</div>
      </div>

      {role && (
        <button
          onClick={logout}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Logout
        </button>
      )}
    </nav>
  );
}