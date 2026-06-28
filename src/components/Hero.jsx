'use client';
import Image from 'next/image';

export default function Hero() {
  const scrollToContact = () => {
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
        const navHeight = document.querySelector('nav').offsetHeight;
        const targetPosition = contactSection.offsetTop - navHeight;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    }
  };

  const scrollToPortfolio = () => {
    const portfolioSection = document.querySelector('#portfolio');
    if (portfolioSection) {
        const navHeight = document.querySelector('nav').offsetHeight;
        const targetPosition = portfolioSection.offsetTop - navHeight;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="section">
      <div className="section__container">
        <div className="content">
          <p className="subtitle">HELLO</p>
          <h1 className="title">
            I&apos;m <span>Mahendar Kumar<br />a</span> Junior Software Developer
          </h1>
          <p className="description">
            Welcome to my portfolio! I&apos;m Mahendar Kumar, a Junior Software Developer skilled in full-stack web development, automation scripting, and AI workflows. I leverage technologies like React.js, Node.js, .NET ASP.NET, MySQL, and Python to build scalable, high-performance applications.
          </p>
          <div className="action__btns">
            <button className="hire__me" onClick={scrollToContact}>Hire Me</button>
            <button className="portfolio" onClick={scrollToPortfolio}>Projects</button>
            <button className="view__resume" onClick={() => window.open('/resume-print.html', '_blank')}>View Resume</button>
          </div>
          <div className="social__links">
            <h3>Connect With Me</h3>
            <div className="social__icons">
              <a href="https://www.linkedin.com/in/mahendar-kumar/" target="_blank" rel="noopener noreferrer" className="social__link">
                <i className="ri-linkedin-box-fill"></i>
                <span>LinkedIn</span>
              </a>
              <a href="https://github.com/mahendarkumar397" target="_blank" rel="noopener noreferrer" className="social__link">
                <i className="ri-github-fill"></i>
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>
        <div className="image">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/img2.jpg" alt="profile" />
        </div>
      </div>
    </section>
  );
}
