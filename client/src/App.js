import React from "react";
import { Navigate, Route, Routes, useNavigate} from 'react-router-dom';
import Register from "./pages/Register";
import Login from "./pages/Login";
import Home from "./pages/Home"
import { useEffect } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const token = localStorage.getItem('token');
  useEffect(() => {
  const isDark = localStorage.getItem("darkMode") === "true";
  if (isDark) {
    document.body.classList.add("dark");
  } else {
    document.body.classList.remove("dark");
  }
}, []);

  return (
    <>
    
     <Routes>
      <Route path="/register" element={token ? <Navigate to="/" /> : <Register />}/>
      <Route path="/login" element={token ? <Navigate to="/" /> : <Login />}/>
      <Route path="/" element={token ? <Home /> : <Navigate to="/login" /> } />
     </Routes> 
     {/* 🔔 Toasts enabled here */}
      <ToastContainer
        position="top-right"
        autoClose={2500}
        theme="colored"
      />
    </>
  );
}

export default App;
