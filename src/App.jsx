import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { AnimatePresence } from 'framer-motion'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Careers from './pages/Careers'
import Contact from './pages/Contact'
import HelpFAQ from './pages/HelpFAQ'
import Privacypolicy from './pages/Privacypolicy'

import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";

export default function App(){
  return (
    <div className="min-h-screen flex flex-col text-gray-800">
      <Header />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/about" element={<About/>} />
            <Route path="/services" element={<Services/>} />
            <Route path="/careers" element={<Careers/>} />
            <Route path="/contact" element={<Contact/>} />
            <Route path="/privacypolicy" element={<Privacypolicy/>} />
            <Route path="/helpFaq" element={<HelpFAQ/>} />



             <Route path="/login" element={<Login />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/user" element={<UserDashboard />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  )
}

