import React, { useState, useEffect} from 'react';
import { ChevronUp, MapPin, Mail, Phone, Twitter, Facebook, Instagram, Linkedin } from 'lucide-react';
import './STYLES/LandingPage.css'; // Import the CSS file
import NeuralBackground from './NeuralBackground';
import { Link } from 'react-router-dom';

const MRUHWebsite = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [currentRecruiter,setCurrentRecruiter]=useState(0)

const recruiters = [
  {
    name: 'Google',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg',
    url: 'https://www.google.com/'
  },
  {
    name: 'Microsoft',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg',
    url: 'https://www.microsoft.com/'
  },
  {
    name: 'Amazon',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg',
    url: 'https://www.amazon.com/'
  },
  {
    name: 'IBM',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg',
    url: 'https://www.ibm.com/'
  },
  {
    name: 'Apple',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg',
    url: 'https://www.apple.com/'
  },
  {
    name: 'Meta',
    logo: 'https://1000logos.net/wp-content/uploads/2021/10/Meta-Logo.png',
    url: 'https://about.meta.com/'
  },
  {
    name: 'Intel',
    logo: 'https://www.gannett-cdn.com/presto/2020/10/02/PPHX/15c0636b-410b-475f-94cf-9cc33e9eb596-logo-classicblue-3000px.png',
    url: 'https://www.intel.com/'
  },
  {
    name: 'Oracle',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg',
    url: 'https://www.oracle.com/'
  }
];


  const testimonials = [
    "The Director is responsible for steering the university's overall strategic direction, ensuring the delivery of quality education, and upholding the institution's mission and values.",
    "This officer manages the daily operations of the university's administrative functions, including overseeing facility management, coordinating with various departments, and ensuring efficient budgeting and resource allocation.",
    "The Dean leads the academic division by developing and implementing educational policies, managing faculty recruitment, and overseeing curriculum design.",
    "Dedicated to enhancing the student experience, the Dean focuses on promoting student welfare, managing support services, and facilitating programs related to student life.",
    "Tasked with executing unique or time-sensitive projects, the Officer on Special Duty works directly under senior administration to address specific institutional needs.",
    "This officer plays a crucial role in preparing students for the job market by organizing skill development workshops, coordinating campus recruitment drives, and establishing partnerships with companies."
  ];

  useEffect(() => {
    const testimonialInterval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 4000);

    const recruiterInterval = setInterval(() => {
      setCurrentRecruiter((prev) => (prev + 1) % recruiters.length);
    }, 3000);

    return () => {
      clearInterval(testimonialInterval);
      clearInterval(recruiterInterval);
    };
  }, []);

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    setIsMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleMobileMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="mruh-website">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="logo">
              <img 
                src="https://static.wixstatic.com/media/6685d7_3d4e7a3b47f645e6b8cada0ebadaae63~mv2.png/v1/fill/w_424,h_100,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/MRU-Logo2.png" 
                alt="MRUH Logo"
              />
            </div>
            
            <nav className="navbar">
              <ul>
                {['home', 'about', 'clients', 'team', 'contact'].map((section) => (
                  <li key={section}>
                    <a
                      onClick={() => scrollToSection(section)}
                      className={activeSection === section ? 'active' : ''}
                    >
                        {section.toUpperCase()}
                    </a>
                  </li>
                ))}
                <li><Link to="/login">LOGIN</Link></li>
              </ul>
              
              <button className="mobile-nav-toggle" onClick={toggleMobileMenu}>
                ☰
              </button>
            </nav>
          </div>

          {/* Mobile Menu */}
          <div className={`mobile-menu ${isMenuOpen ? 'active' : ''}`}>
            {['home', 'about', 'clients', 'team', 'contact'].map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
              >
                { section.charAt(0).toUpperCase() + section.slice(1)}
              </button>
            ))}
            <button><Link to="/login">LOGIN</Link></button>
          </div>
        </div>
      </header>

      {/* home Section */}
      <section id="home" className="home">
        <div className="container">
            <NeuralBackground/>
          <div className="home-content" style={{position:'relative',zIndex:1,color:"white",padding:'2rem'}}>
            <h1>Welcome to MRUH Placements</h1>
            <h2>Designing the Bridge Between Talent and Opportunity.</h2>
            <a href="#about" className="btn-get-started" onClick={(e) => {e.preventDefault(); scrollToSection('about');}}>
              <span className="get-started-icon">→</span>
              Get Started
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section section-bg">
        <div className="container">
          <div className="section-title section-title-about">
            <h3 className='about-heading'>About us</h3>
            <h3 className='about-heading'>Training and Placement Cell</h3>
            <p className='about-para'>
              The Training and Placement Cell plays a vital role in shaping the future of students and stands as a cornerstone of the Institute. 
              It is dedicated to guiding students in achieving their career aspirations by helping them develop essential employability skills 
              and preparing them for successful employment. This mission is accomplished by fostering strong collaborations among students, 
              alumni, faculty, and industry partners.
            </p>
          </div>

          <div className="about-grid">
            <div className="icon-box training">
              <h3>Training</h3>
              <p>
                This cell continuously strives to help students in pursuing their career goals by acquiring employment-seeking skills 
                and ultimately to attain desired employment. This is accomplished through building a strong partnership amongst students, 
                alumni, faculty-members and industries.
              </p>
            </div>

            <div className="icon-box placement">
              <h3>Placement</h3>
              <p>
                Some colleges have placement cells that assist students in preparing for a better future. They provide support to graduate 
                and undergraduate students through Career Counselling, Workshops, Mock Interviews, Trainings, Internships and Industrial Visits, 
                and also On-Campus Placements for Jobs.
              </p>
            </div>
          </div>
        </div>
      </section>



      {/* Clients Section */}
      <section id="clients" className="section">
        <div className="container">
          <div className="section-title">
            <h3>Our Recruiters</h3>
            <p>Click on Image for more Details</p>
          </div>
          
          <div className="recruiters-grid">
            {recruiters.map((recruiter, index) => (
              <a
                key={index}
                href={recruiter.url}
                target="_blank"
                className="recruiter-item"
              >
                <img
                  src={recruiter.logo}
                  alt={recruiter.name}
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section section-bg">
        <div className="container">
          <div className="values-grid">
            <div className="value-card mission">
              <div className="value-card-content">
                <h5>Our Mission</h5>
                <p>
                  To impart value based futuristic higher education moulding students into globally competent empowered youth, 
                  rich in culture and ethics along with professional expertise. To promote Innovation, Entrepreneurship, 
                  Research and Development for the broad purpose of fulfilling societal goals such as Societal Welfare and benefit.
                </p>
              </div>
            </div>

            <div className="value-card plan">
              <div className="value-card-content">
                <h5>Our Plan</h5>
                <p>
                  Through workshops and counseling, TPC helps students choose the right career paths based on their skills and interests.
                </p>
              </div>
            </div>

            <div className="value-card vision">
              <div className="value-card-content">
                <h5>Our Vision</h5>
                <p>
                  To be a world class University visualizing a great future for the young aspirants, with innovative nature, 
                  research culture and ethical sensitivities to meet the global challenges improving the Quality of Human Life.
                </p>
              </div>
            </div>

            <div className="value-card care">
              <div className="value-card-content">
                <h5>Our Care</h5>
                <p>
                  TPC organizes on-campus and off-campus placement drives, ensuring students get direct access to job opportunities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Testimonials Section */}
      <section className="section test-section" >
        <div className="container">
          <div className="testimonials-container">
            <div className="testimonial-box">
              <p className="testimonial-text">
                {testimonials[currentTestimonial]}
              </p>
            </div>
            
            <div className="testimonial-dots">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`dot ${index === currentTestimonial ? 'active' : ''}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="section section-bg">
        <div className="container">
          <div className="section-title section-title-about">
            <h3>Our Supporters</h3>
            <p>
              Our administration is dedicated to supporting and nurturing the ideas of students by providing robust support 
              and valuable resources. They believe in the power of innovation and actively encourage students to explore their ideas, 
              offering mentorship, funding, and access to necessary facilities and networks. With their unwavering support, 
              we can confidently pursue our ideas and transform them into impactful projects that contribute to the growth 
              and success of our institution.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section">
        <div className="container">
          <div className="section-title">
            <h2>Contact</h2>
            <p>We are ready to clarify your queries please contact us for your queries.</p>
          </div>

          <div className="contact-grid">
            <div className="contact-item">
              <div className="contact-icon address">
                <MapPin size={24} />
              </div>
              <h3>Our Address</h3>
              <p>School of Engineering, Block II</p>
            </div>

            <div className="contact-item">
              <div className="contact-icon email">
                <Mail size={24} />
              </div>
              <h3>Email Us</h3>
              <p>TNPC@mruh.ac.in<br />TNPC2@mruh.ac.in</p>
            </div>

            <div className="contact-item">
              <div className="contact-icon phone">
                <Phone size={24} />
              </div>
              <h3>Call Us</h3>
              <p>+91 123456<br />+91 789127</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
       
          <div className="container">
            <div className="footer-grid">
              <div className="footer-info">
                <h3>MRUH</h3>
                <p>
                  Malla Reddy University Hyderabad<br />
                  Telangana, 522102<br />
                  INDIA<br /><br />
                  <strong>Phone:</strong> +91 12345678<br />
                  <strong>Email:</strong> TNPC@mruh.ac.in
                </p>
              </div>

              <div className="footer-map">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3803.8413990203458!2d78.44133607463071!3d17.562736197731034!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb8ff8652b6823%3A0x981713dbb4b708c3!2sMalla%20Reddy%20University!5e0!3m2!1sen!2sin!4v1754071644051!5m2!1sen!2sin"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="MRUH Location"
                ></iframe>
              </div>
            </div>
         
        </div>

        <div className="copyright">
            &copy; Copyright <strong>2025 Malla Reddy University of Hyderabad</strong>. All Rights Reserved <br />
            Designed and Maintained by WEMADE Team
        </div>
              
      </footer>

      {/* Back to Top Button */}
      <button
        className="back-to-top"
        onClick={() => scrollToSection('home')}
        aria-label="Back to top"
      >
        <ChevronUp size={24} />
      </button>
    </div>
  );
};

export default MRUHWebsite