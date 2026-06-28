'use client';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="section__container">
        <div className="content">
          <p className="subtitle">ABOUT ME</p>
          <h1 className="title">
            Passionate <span>Software Developer</span> focused on Scalability
          </h1>
          <p className="description">
            Junior Software Developer with hands-on experience in full-stack web development, leveraging React.js, Node.js, .NET ASP.NET, and MySQL to build scalable, user-focused applications. Demonstrated expertise in Python automation, Selenium-driven data extraction, and RESTful API integration, complemented by strong skills in CI/CD, Docker, and Agile methodologies. Proven track record of enhancing system performance and user engagement through optimized code and collaborative teamwork.
          </p>
          <div className="skills">
            <h3>Technical Skills</h3>
            <div className="skill__tags">
              <span className="skill__tag">React.js</span>
              <span className="skill__tag">Node.js</span>
              <span className="skill__tag">.NET ASP.NET</span>
              <span className="skill__tag">C# & Hangfire</span>
              <span className="skill__tag">Kotlin (Android)</span>
              <span className="skill__tag">JavaScript (ES6+)</span>
              <span className="skill__tag">TypeScript</span>
              <span className="skill__tag">Python</span>
              <span className="skill__tag">MySQL</span>
              <span className="skill__tag">Selenium</span>
              <span className="skill__tag">TailwindCSS</span>
              <span className="skill__tag">Docker</span>
              <span className="skill__tag">Core Java</span>
              <span className="skill__tag">RESTful APIs</span>
            </div>
          </div>
          <div className="social__links">
            <h3>Professional Profiles</h3>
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
          <div className="about__stats">
            <div className="stat__item">
              <h3>15+</h3>
              <p>Projects Completed</p>
            </div>
            <div className="stat__item">
              <h3>Junior Dev</h3>
              <p>Experience Level</p>
            </div>
            <div className="stat__item">
              <h3>Full Stack</h3>
              <p>Development Focus</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
