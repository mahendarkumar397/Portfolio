'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setIsMenuOpen(false);
    const element = document.querySelector(id);
    if (element) {
      const navHeight = document.querySelector('nav').offsetHeight;
      const targetPosition = element.offsetTop - navHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav style={isScrolled ? { backgroundColor: 'rgba(10, 10, 10, 0.95)', backdropFilter: 'blur(10px)' } : {}}>
      <div className="nav__content">
        <div className="logo"><Link href="#home" onClick={(e) => handleLinkClick(e, '#home')}>Mahendar kumar</Link></div>
        <label htmlFor="check" className="checkbox">
          <i className="ri-menu-line"></i>
        </label>
        <input 
          type="checkbox" 
          name="check" 
          id="check" 
          checked={isMenuOpen} 
          onChange={() => setIsMenuOpen(!isMenuOpen)} 
        />
        <ul>
          <li><Link href="#home" onClick={(e) => handleLinkClick(e, '#home')}>Home</Link></li>
          <li><Link href="#about" onClick={(e) => handleLinkClick(e, '#about')}>About</Link></li>
          <li><Link href="#resume" onClick={(e) => handleLinkClick(e, '#resume')}>Resume</Link></li>
          <li><Link href="#portfolio" onClick={(e) => handleLinkClick(e, '#portfolio')}>Portfolio</Link></li>
          <li><Link href="#contact" onClick={(e) => handleLinkClick(e, '#contact')}>Contact</Link></li>
        </ul>
      </div>
    </nav>
  );
}
