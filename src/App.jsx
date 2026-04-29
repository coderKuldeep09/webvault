import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./assets/pages/Login.jsx";
import Navbar from "./assets/pages/Navbar.jsx";
import Organiser from './assets/pages/Organiser.jsx';
import UserPage from "./assets/pages/UserPage.jsx";
import AdminLogin from "./assets/pages/AdminLogin.jsx";
import OrganiserPage from "./assets/pages/OrganiserDashboard.jsx";
import { ThemeProvider } from "./assets/pages/ThemeProvider.jsx";

export default function App() {
  return (
    <>
      <ThemeProvider>
        <BrowserRouter>
          {/* <Navbar /> */}
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/login" element={<Login />} />
            <Route path="/organiser" element={<Organiser />} />
            <Route path="/userpage" element={<UserPage />} />
            <Route path="/adminlogin" element={<AdminLogin />} />
            <Route path="/organiserPage" element={<OrganiserPage />} />
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </>
  );
}


 