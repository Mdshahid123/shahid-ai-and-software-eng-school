import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaUserCircle,FaAngleDown } from 'react-icons/fa';
import './NavBar.css';

const NavBar = () => {
  const [isLogin,setLogin]=useState(true)
  const [isDark, setIsDark] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleDarkMode = () => {
    setIsDark(!isDark);
    document.body.classList.toggle('dark-mode', !isDark);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header className={`navbar ${isDark ? 'navbar-dark' : 'navbar-light'}`}>
      <div className="container navbar-container">
        {/* ─── Left: Logo + Divider + Brand ─── */}
        <div  className="navbar-left">
          <div className="navbar-logo">
            <Link to="/" className="logo-link">
              <div className="logo-icon">🦁</div>
            </Link>
          </div>
          <div className="navbar-divider"></div>
          <div className="navbar-brand">
            <Link to="/" className="brand-link">
              <span className="brand-line1">Shahid</span>
              <span className="brand-line2"> AI & Software Eng School</span>
            </Link>
          </div>
        </div>

        {/* ─── Center: Navigation Links ─── */}
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/course">Courses</Link></li>
          <li><Link to="/CoursePlayers">CoursePlayer</Link></li>
          <li><Link to="/blog">Blog</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>

        {/* ─── Right: Login, Signup, Dark Toggle ─── */}
        <div className="navbar-right">

          {  
          isLogin 
          ?
          <div style={{display:'flex', gap:'5px', alignItems:"center", cursor:"pointer"}}>
            <FaUserCircle style={{color:'white',fontSize:'30px'}} className="profile-icon" />
            <span style={{color:'white'}} className="profile-name">md shahid</span>
            <  FaAngleDown style={{color:"white"}} />
          </div>
          :
          <>
          <Link to="/login" className="btn btn-outline">Login</Link>
          <Link to="/login" className="btn btn-outline">Signup</Link>
          </>

          }
          <button onClick={toggleDarkMode} className="dark-toggle-btn">
            {isDark ? '☼' : '☾'}
          </button>
        </div>

        {/* ─── Hamburger (mobile) ─── */}
        <button className="hamburger" onClick={toggleMobileMenu}>
          <span className="hamburger-bar"></span>
          <span className="hamburger-bar"></span>
          <span className="hamburger-bar"></span>
        </button>
      </div>
      
      {/* ─── Mobile Menu ─── */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <Link to="/" onClick={() => setMobileMenuOpen(false)}>Home</Link>
        <Link to="/courses" onClick={() => setMobileMenuOpen(false)}>Courses</Link>
        <Link to="/blog" onClick={() => setMobileMenuOpen(false)}>Blog</Link>
        <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
        <div className="mobile-actions">
        </div>
          <Link to="/login" className="btn btn-outline" onClick={() => setMobileMenuOpen(false)}>Login</Link>
        
          <Link to="/login" className="btn btn-outline" onClick={() => setMobileMenuOpen(false)}>Signup</Link>
        
      </div>
    </header>
  );
};

export default NavBar;