'use client';
import Link from 'next/link';

export default function Footer() {
  const scrollToTop = (e, id) => {
    e.preventDefault();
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
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__content">
          <div className="footer__section">
            <h3>Mahendar Kumar</h3>
            <p>A passionate Junior Software Developer from India, focused on building scalable full-stack web applications and robust data extraction solutions.</p>
          </div>
          <div className="footer__section">
            <h3>Quick Links</h3>
            <ul className="footer__links">
              <li><Link href="#home" onClick={(e) => scrollToTop(e, '#home')}>Home</Link></li>
              <li><Link href="#about" onClick={(e) => scrollToTop(e, '#about')}>About</Link></li>
              <li><Link href="#portfolio" onClick={(e) => scrollToTop(e, '#portfolio')}>Portfolio</Link></li>
              <li><Link href="#contact" onClick={(e) => scrollToTop(e, '#contact')}>Contact</Link></li>
            </ul>
          </div>
          <div className="footer__section">
            <h3>Connect</h3>
            <div className="footer__social">
              <a href="https://www.linkedin.com/in/mahendar-kumar/" target="_blank" rel="noopener noreferrer" className="footer__social__link">
                <i className="ri-linkedin-box-fill"></i>
                <span>LinkedIn</span>
              </a>
              <a href="https://github.com/mahendarkumar397" target="_blank" rel="noopener noreferrer" className="footer__social__link">
                <i className="ri-github-fill"></i>
                <span>GitHub</span>
              </a>
            </div>
          </div>
          <div className="footer__section">
            <h3>Contact Info</h3>
            <div className="footer__contact">
              <p><i className="ri-mail-line"></i> webmahendarkumar@gmail.com</p>
              <p><i className="ri-phone-line"></i> +91 6369609721</p>
              <p><i className="ri-map-pin-line"></i> Chennai, Tamil Nadu, India</p>
            </div>
          </div>
        </div>
        <div className="footer__bottom">
          <p>&copy; 2026 Mahendar Kumar. All rights reserved. | Software Developer Portfolio</p>
        </div>
      </div>
    </footer>
  );
}
