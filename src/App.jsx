import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './Component/Home'
import AboutUs from './Component/AboutUs'
import Contact from './Component/Contact'
import Login from './Component/Login'
import SideNav from './Component/SideNav'
import Services from './Component/Services'
import Term from './Component/Term'

function App() {
  return (
    <Router>
      <SideNav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/term" element={<Term />} />
        <Route path="/login" element={<Login />} />
        <Route path="/services" element={<Services />} />
      </Routes>
    </Router>
  )
}

export default App
