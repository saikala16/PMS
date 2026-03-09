import React, { useEffect, useState } from "react";
import './App.css'
import Home from "./pages/Home";
import About from "./pages/About";
import Features from "./pages/Features";
import Pricing from "./pages/Pricing";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Students from "./pages/Students";
import StudentSignup from "./pages/StudentSignup";
import StudentLogin from "./pages/StudentLogin";
import Sidebar from "./Components/Sidebar";




function App() {
  return(
   <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/About" element={<About/>}/>
      <Route path="/Features" element={<Features/>}/>
      <Route path="/Pricing" element={<Pricing/>}/>
      <Route path="/Contact" element={<Contact/>}/>
      <Route path="/Login" element={<Login/>}/>
      <Route path="/Signup" element={<Signup/>}/>
      <Route path="/Dashboard" element={<Dashboard/>}/>
      <Route path="/Profile" element={<Profile/>}/>
      <Route path="/Students" element={<Students/>}/>
      <Route path="/StudentSignup" element={<StudentSignup/>}/>
      <Route path="/student-login" element={<StudentLogin/>}/>
      <Route path="/students" element={<Sidebar/>}/>
      
    </Routes>
    </BrowserRouter>
  )
}

export default App;
