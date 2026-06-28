'use client';

export default function Resume() {
  const openResume = () => {
    window.open('/resume-print.html', '_blank');
  };

  const downloadResume = () => {
    window.open('/resume-print.html?print=true', '_blank');
  };

  return (
    <section id="resume" className="section">
      <div className="section__container resume__grid__layout">
        <div className="content resume__content__area">
          <p className="subtitle">RESUME</p>
          <h1 className="title">
            My <span>Journey</span> & Experience
          </h1>
          
          <div className="resume__columns">
            {/* Left Column: Work Experience */}
            <div className="resume__column">
              <h3 className="column__title"><i className="ri-briefcase-line"></i> Work Experience</h3>
              <div className="timeline">
                <div className="timeline__item">
                  <div className="timeline__dot"></div>
                  <div className="timeline__card">
                    <div className="timeline__header">
                      <h4>Junior Software Developer</h4>
                      <span className="company">BLUEPMS SOFTWARE SOLUTIONS PVT. LTD.</span>
                      <span className="period">Nov 2025 — Present</span>
                    </div>
                    <ul className="timeline__bullets">
                      <li>Developed and enhanced core modules for the BLUEPMS hotel management system across multiple workflows.</li>
                      <li>Designed and architected frontend/backend solutions, operational dashboards, messaging, and a scalable AI recruiting pipeline.</li>
                      <li>Integrated automated testing frameworks in Python, reducing bug resolution time by 30%.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Education & Certifications */}
            <div className="resume__column">
              <h3 className="column__title"><i className="ri-book-open-line"></i> Education</h3>
              <div className="timeline">
                <div className="timeline__item">
                  <div className="timeline__dot"></div>
                  <div className="timeline__card">
                    <div className="timeline__header">
                      <h4>Bachelor of Computer Applications (BCA)</h4>
                      <span className="company">Agurchand Manmull Jain College, Chennai</span>
                      <span className="period">2022 — Present</span>
                    </div>
                    <ul className="timeline__bullets">
                      <li>Developed a project management system, boosting team productivity by 30%.</li>
                      <li>Led data analysis using Python and SQL, improving research efficiency by 25%.</li>
                    </ul>
                  </div>
                </div>
              </div>

              <h3 className="column__title" style={{ marginTop: '1.5rem' }}><i className="ri-award-line"></i> Certifications</h3>
              <div className="certifications__grid">
                <div className="cert__card">
                  <i className="ri-verified-badge-line"></i>
                  <div>
                    <h5>Oracle Web Development</h5>
                    <p>Oracle &bull; Jan 2026</p>
                  </div>
                </div>
                <div className="cert__card">
                  <i className="ri-verified-badge-line"></i>
                  <div>
                    <h5>Udemy Web Development</h5>
                    <p>Udemy &bull; Jan 2026</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="image resume__preview__container">
          <div className="resume__image">
            <div className="resume__icon animate__pulse">
              <i className="ri-file-pdf-line"></i>
              <h3>Interactive PDF Resume</h3>
              <p>View, print, or save a perfectly formatted A4 copy of my developer profile.</p>
            </div>
            <div className="resume__actions">
              <button className="view__resume__btn" onClick={openResume}>
                <i className="ri-eye-line"></i> View & Print Resume
              </button>
              <button className="download__btn" onClick={downloadResume}>
                <i className="ri-download-line"></i> Download Resume
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
