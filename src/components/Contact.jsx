'use client';
import { useState } from 'react';

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  const sendEmail = (e) => {
    e.preventDefault();
    const email = 'webmahendarkumar@gmail.com';
    const subject = 'Portfolio Inquiry';
    const body = `Hi Mahendar,\n\nI'd like to discuss a project with you.\n\nBest regards,`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(gmailUrl, '_blank');
  };

  const handleTest = (e) => {
    e.preventDefault();
    const form = document.getElementById('contactForm');
    if (form) {
      form.querySelector('input[name="name"]').value = 'Test User';
      form.querySelector('input[name="email"]').value = 'test@example.com';
      form.querySelector('input[name="user_subject"]').value = 'Test Message';
      form.querySelector('textarea[name="message"]').value = 'This is a test message to verify the form is working correctly.';
      showMessage('Test data filled! Now click "Send Message" to test the form.', 'info');
    }
  };

  const showMessage = (text, type) => {
    setMessage({ text, type });
    setTimeout(() => {
      setMessage({ text: '', type: '' });
    }, 5000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const userSubject = form.user_subject.value.trim();
    const messageText = form.message.value.trim();
    
    if (!name || !email || !userSubject || !messageText) {
      showMessage('Please fill in all fields before sending.', 'info');
      return;
    }
    
    setLoading(true);
    showMessage('Sending your message...', 'loading');
    
    try {
      const formData = new FormData();
      formData.append('access_key', '0a1c1bfe-28b3-4c8d-bc53-6d35849b7a5a');
      formData.append('subject', `New Contact Form: ${userSubject}`);
      formData.append('from_name', 'Portfolio Contact Form');
      formData.append('replyto', 'webmahendarkumar@gmail.com');
      formData.append('redirect', 'https://web3forms.com/success');
      formData.append('template', 'table');
      formData.append('bot', ''); 
      formData.append('name', name);
      formData.append('email', email);
      formData.append('user_subject', userSubject);
      formData.append('message', messageText);
      
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });
      
      const result = await response.json();
      
      if (response.status === 200 && result.success) {
        showMessage('Thank you! Your message has been sent successfully.', 'success');
        form.reset();
      } else {
        showMessage('Sorry, there was an error sending your message.', 'info');
      }
    } catch (error) {
      showMessage('Sorry, there was an error sending your message. Check internet connection.', 'info');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="section__container">
        <div className="content">
          <p className="subtitle">CONTACT</p>
          <h1 className="title">
            Let&apos;s <span>Work</span> Together
          </h1>
          <p className="description">
            I&apos;m excited to continue my professional journey and am open to new opportunities and exciting collaborations. Whether you have a question, want to discuss software development projects, or request custom automation tools, feel free to reach out!
          </p>
          
          <div className="contact__info">
            <div className="contact__item">
              <i className="ri-mail-line"></i>
              <div>
                <h4>Email</h4>
                <p>webmahendarkumar@gmail.com</p>
              </div>
            </div>
            <div className="contact__item">
              <i className="ri-phone-line"></i>
              <div>
                <h4>Phone</h4>
                <p>+91 6369609721</p>
              </div>
            </div>
            <div className="contact__item">
              <i className="ri-map-pin-line"></i>
              <div>
                <h4>Location</h4>
                <p>Chennai, Tamil Nadu, India</p>
              </div>
            </div>
          </div>
        </div>
        <div className="image">
          <div className="simple__contact">
            <div className="contact__card">
              <div className="contact__icon">
                <i className="ri-mail-send-line"></i>
              </div>
              <h3>Get In Touch</h3>
              <p>Ready to work together? Send me a message!</p>
              
              <div className="contact__methods">
                <button onClick={sendEmail} className="contact__btn primary">
                  <i className="ri-mail-line"></i>
                  Send Email
                </button>
                
                <a href="https://wa.me/+916369609721?text=Hi%20Mahendar,%20I'd%20like%20to%20discuss%20a%20project%20with%20you." className="contact__btn whatsapp" target="_blank" rel="noopener noreferrer">
                  <i className="ri-whatsapp-line"></i>
                  WhatsApp
                </a>  
                
                <a href="tel:+916369609721" className="contact__btn phone">
                  <i className="ri-phone-line"></i>
                  Call Now
                </a>
              </div>
              
              <div className="contact__info__simple">
                <p><i className="ri-time-line"></i> Response within 24 hours</p>
                <p><i className="ri-shield-check-line"></i> 100% reliable communication</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Hidden Web3Forms for completion if needed by the test button */}
      <div style={{ display: 'none' }}>
        <form id="contactForm" onSubmit={handleSubmit}>
            <input type="text" name="name" />
            <input type="email" name="email" />
            <input type="text" name="user_subject" />
            <textarea name="message"></textarea>
            <button type="submit" id="submitBtn">Send</button>
            <button id="testBtn" onClick={handleTest}>Test</button>
        </form>
        <div id="formMessage" className={`form__message ${message.type}`} style={{ display: message.text ? 'block' : 'none' }}>
            {message.text}
        </div>
      </div>
    </section>
  );
}
