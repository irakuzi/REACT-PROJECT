import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { useState } from 'react';

const SideNav = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className={`hamburger ${isOpen ? 'active' : ''}`} onClick={() => setIsOpen(!isOpen)}>
        <span className="line"></span>
        <span className="line"></span>
        <span className="line"></span>
      </div>
      <nav className={`sidenav ${isOpen ? 'open' : ''}`}>
        <Link to="/" onClick={() => setIsOpen(false)}>🏠 HOME</Link>
        <Link to="/about" onClick={() => setIsOpen(false)}>ℹ️ ABOUT US</Link>
        <Link to="/contact" onClick={() => setIsOpen(false)}>📞 CONTACT</Link>
        <Link to="/term" onClick={() => setIsOpen(false)}>📄 TERM</Link>
        <Link to="/login" onClick={() => setIsOpen(false)}>🔐 LOG IN</Link>
      </nav>
    </>
  );
};

export default SideNav;
