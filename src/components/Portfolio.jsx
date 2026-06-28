'use client';
import { useState } from 'react';
import Image from 'next/image';

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState('professional');

  return (
    <section id="portfolio" className="section">
      <div className="section__container">
        <div className="content">
          <p className="subtitle">PORTFOLIO</p>
          <h1 className="title">
            My <span>Recent</span> Projects
          </h1>
          <p className="description">
            Explore a selection of my work, categorized into professional software delivered during my tenure at BLUEPMS and my personal open-source projects.
          </p>
        </div>
        
        <div className="portfolio__tabs">
          <button 
            className={`tab__btn ${activeTab === 'professional' ? 'active' : ''}`} 
            onClick={() => setActiveTab('professional')}
          >
            Professional Work (BLUEPMS)
          </button>
          <button 
            className={`tab__btn ${activeTab === 'personal' ? 'active' : ''}`} 
            onClick={() => setActiveTab('personal')}
          >
            Personal Projects
          </button>
        </div>

        {/* Professional Work Tab */}
        <div className={`portfolio__grid tab__content ${activeTab === 'professional' ? 'active' : ''}`}>
          {/* Project 1: AI Recruitment Pipeline */}
          <div className="portfolio__item">
            <div className="portfolio__image">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/scraper.png" alt="AI Interview Pipeline" />
            </div>
            <div className="portfolio__content">
              <span className="project__category">BLUEPMS Product</span>
              <h3>RAG & Voice Interview Pipeline</h3>
              <p>Designed and built an intelligent voice-based screening application. Leverages Whisper for speech transcription and a custom RAG model to automate applicant grading, boosting recruiter efficiency by 50%.</p>
              <div className="portfolio__tags">
                <span>Python</span>
                <span>Ollama</span>
                <span>Whisper</span>
                <span>RAG</span>
                <span>REST API</span>
              </div>
              <div className="portfolio__actions">
                <span className="work__tag"><i className="ri-briefcase-line"></i> Production Software</span>
              </div>
            </div>
          </div>
          
          {/* Project 2: BidsBlue & ConnectsBlue */}
          <div className="portfolio__item">
            <div className="portfolio__image">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/realestate.png" alt="BidsBlue & ConnectsBlue Client" />
            </div>
            <div className="portfolio__content">
              <span className="project__category">BLUEPMS Logistics</span>
              <h3>BidsBlue & ConnectsBlue Portals</h3>
              <p>Developed responsive web and client portals for logistics platforms. Created the user interface dashboards, integrated real-time notification systems, and cooperated on background REST API sync services.</p>
              <div className="portfolio__tags">
                <span>React.js</span>
                <span>Tailwind CSS</span>
                <span>WebSockets</span>
                <span>REST API</span>
                <span>Node.js</span>
              </div>
              <div className="portfolio__actions">
                <span className="work__tag"><i className="ri-briefcase-line"></i> Production Software</span>
              </div>
            </div>
          </div>
          

        </div>

        {/* Personal Projects Tab */}
        <div className={`portfolio__grid tab__content ${activeTab === 'personal' ? 'active' : ''}`}>
          {/* Project 0: MiniShare */}
          <div className="portfolio__item">
            <div className="portfolio__image">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/minishare.png" alt="MiniShare" />
            </div>
            <div className="portfolio__content">
              <span className="project__category">Personal Project</span>
              <h3>MiniShare - Decentralized File Engine</h3>
              <p>A production-grade P2P file-sharing engine. Implemented zero-RAM streaming using the File System Access API and custom active backpressure flow control to transfer 10GB+ files without crashing.</p>
              <div className="portfolio__tags">
                <span>WebRTC</span>
                <span>Node.js</span>
                <span>React.js</span>
                <span>Networking</span>
              </div>
              <div className="portfolio__actions" style={{display: "flex", gap: "10px"}}>
                <a href="https://github.com/mahendarkumar397/MiniShare" target="_blank" rel="noopener noreferrer" className="view__project"><i className="ri-github-fill"></i> View Code</a>
                <a href="https://mini-share.vercel.app/" target="_blank" rel="noopener noreferrer" className="view__project">Live App</a>
              </div>
            </div>
          </div>

          {/* Project 1: High-Performance Web Scraper */}
          <div className="portfolio__item">
            <div className="portfolio__image">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/scraper.png" alt="High-Performance Web Scraper" />
            </div>
            <div className="portfolio__content">
              <span className="project__category">Personal Project</span>
              <h3>High-Performance Web Scraper</h3>
              <p>Designed a scalable web scraping system using Python, Selenium, and Puppeteer. Extracts and processes 10k+ records with dynamic page handling and anti-bot bypass strategies.</p>
              <div className="portfolio__tags">
                <span>Python</span>
                <span>Selenium</span>
                <span>BeautifulSoup</span>
                <span>REST API</span>
                <span>Pandas</span>
              </div>
              <div className="portfolio__actions">
                <a href="https://github.com/mahendarkumar397" target="_blank" rel="noopener noreferrer" className="view__project"><i className="ri-github-fill"></i> View Code</a>
              </div>
            </div>
          </div>
          
          {/* Project 2: Full-Stack E-Commerce Platform */}
          <div className="portfolio__item">
            <div className="portfolio__image">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/e-commerce 2.png" alt="E-commerce Website" />
            </div>
            <div className="portfolio__content">
              <span className="project__category">Personal Project</span>
              <h3>Full-Stack E-Commerce Brand</h3>
              <p>Developed a responsive e-commerce web application with product search, filtering, wishlist, secure checkout, MySQL backend, and Razorpay gateway integration.</p>
              <div className="portfolio__tags">
                <span>React.js</span>
                <span>Tailwind CSS</span>
                <span>Bootstrap</span>
                <span>Razorpay</span>
                <span>MySQL</span>
              </div>
              <div className="portfolio__actions">
                <a href="https://mahendarecoomerceproject.netlify.app/" target="_blank" rel="noopener noreferrer" className="view__project">View Live Project</a>
              </div>
            </div>
          </div>
          
          {/* Project 3: Real-Estate Landing Page */}
          <div className="portfolio__item">
            <div className="portfolio__image">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/realestate.png" alt="real-estate landing page" />
            </div>
            <div className="portfolio__content">
              <span className="project__category">Personal Project</span>
              <h3>Real-Estate Platform</h3>
              <p>Developed a modern real-estate agency landing page using React.js for clean component state management and Web3Forms for inquiry backend.</p>
              <div className="portfolio__tags">
                <span>React.js</span>
                <span>Tailwind CSS</span>
                <span>JavaScript</span>
                <span>Web3Forms</span>
              </div>
              <div className="portfolio__actions">
                <a href="https://mahendar-realestate.netlify.app/" target="_blank" rel="noopener noreferrer" className="view__project">View Live Project</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
