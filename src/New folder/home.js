import React from 'react'
import './home.css'
import { Link } from 'react-router-dom';
import A1 from '../assets/images/output-onlinegiftools.gif'
import App from '../assets/images/MobileApp1228352713.png'
import iot from '../assets/images/InternetThings173230311.png'
import ai from '../assets/images/Neural28458451.png'
import web from '../assets/images/MobileApp122835271.png'
import cyber from '../assets/images/MobileApp1228352711.png'
import asset from '../assets/images/MobileApp1228352712.png'

import react from '../assets/images/ReactRemovebgPreview5D14F2A5D078088221A31.png'
import Python from '../assets/images/Ellipse3.png'
import css from '../assets/images/Css463E319Bad8E0Edf1Ef71.png'
import php from '../assets/images/PhpRemovebgPreviewF6B34B61Cf9D3F8047292.png'
import node from '../assets/images/NodeRemovebgPreviewC72Be7Faac53510610812.png'
import html from '../assets/images/HtmlRemovebgPreview04977Af14596Deb4E9Cc2.png'
import mysql from '../assets/images/MysqlRemovebgPreviewD94F3B119C5Fe2F69A561.png'
import linux from '../assets/images/LinuxRemovebgPreview94B18C8Eafbc49Acac9B2.png'
import go from '../assets/images/go.png'

import logo from '../assets/images/AfotLogo20F8259Dc801E95Ae3E7311.png'

import  { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const Home = () => {
    
    const location = useLocation();

    // Scroll to services section if URL contains #services
    useEffect(() => {
      if (location.hash === '#services') {
        const servicesSection = document.getElementById('services');
        if (servicesSection) {
          servicesSection.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }, [location]);
  return (
    <div>
      <section id="home" className="sec-1">
        <div className="hero-blob-1"></div>
        <div className="hero-blob-2"></div>
        <div className="hero-circle"></div>
        <div className="hero-shape hero-shape-1"></div>
        <div className="hero-shape hero-shape-2"></div>
        <div className="hero-shape hero-shape-3"></div>
        <div className="hero-shape hero-shape-4"></div>
        <div className="div-1">
            <div className="row">
                <div 
                    className="col-lg-7 col-md-6 col-sm-12 col-12 cont"
                >
                    <div className="tech-header">
                        <h1>ALL FOR ONE TECH</h1>
                    </div>
                    <p>
                        Transforming ideas into exceptional digital solutions. We deliver innovative software and hardware services with expert support for development projects and hackathons. Let's build something amazing together.
                    </p>
                    <div className="button-container">
                        <Link to="/contact" className="btn-primary">Get Started <span className="btn-arrow">→</span></Link>
                        <a href="#services" className="btn-secondary">Our Services</a>
                    </div>
                </div>
                <div 
                    className="col-lg-5 col-md-6 col-sm-12 col-12"
                >
                    <img src={A1} alt="A representation of tech services" />
                </div>
            </div>
        </div>
    </section>



        <section id="services">
            <div className="div-2">
                <div className="services-decorative-shape services-shape-1"></div>
                <div className="services-decorative-shape services-shape-2"></div>
                
                <span className="section-badge">What We Offer</span>
                <h1>Our Services</h1>
                <p className="services-intro">
                    We provide end-to-end technology solutions tailored to your specific requirements,
                    helping businesses innovate and grow in the digital landscape.
                </p>
                <div className="row card-container ">
                    <div className="box">
                        <div className="service-icon">
                            <img src={App} alt="Mobile App Development" /> 
                        </div>
                        <h2>App Development</h2>
                        <p>We build intuitive, high-performance mobile applications with cutting-edge technologies for iOS and Android platforms.</p>
                    </div>
                    <div className="box">
                        <div className="service-icon">
                            <img src={iot} alt="IoT Development" /> 
                        </div>
                        <h2>IoT Development</h2>
                        <p>Connect your business with IoT solutions that enable smart automation, data analytics, and efficient systems integration.</p>
                    </div>
                    <div className="box">
                        <div className="service-icon">
                            <img src={ai} alt="AI/ML Development" /> 
                        </div>
                        <h2>AI/ML Development</h2>
                        <p>Leverage the power of artificial intelligence and machine learning to optimize processes and make data-driven decisions.</p>
                    </div>
                    <div className="box">
                        <div className="service-icon">
                            <img src={web} alt="Web Development" /> 
                        </div>
                        <h2>Web Development</h2>
                        <p>We create responsive, feature-rich web applications and sites that deliver exceptional user experiences across all devices.</p>
                    </div>
                    <div className="box">
                        <div className="service-icon">
                            <img src={cyber} alt="Cyber Security" /> 
                        </div>
                        <h2>Cyber Security</h2>
                        <p>Protect your digital assets with comprehensive security solutions that safeguard against threats and vulnerabilities.</p>
                    </div>
                    <div className="box">
                        <div className="service-icon">
                            <img src={asset} alt="Vulnerability Assessment" /> 
                        </div>
                        <h2>Vulnerability Assessment</h2>
                        <p>Identify and address security weaknesses in your systems with our thorough vulnerability assessment and penetration testing.</p>
                    </div>
                </div>
            </div>
        </section>

        <section>
            <div className="div-3">
                <div className="tech-decorative-shape tech-shape-1"></div>
                <div className="tech-decorative-shape tech-shape-2"></div>
                <div className="tech-decorative-shape tech-shape-3"></div>
                
                <span className="section-badge">Our Expertise</span>
                <h1>Technologies We Use</h1>
                <p className="tech-intro">
                    We leverage industry-leading technologies and frameworks to build robust, 
                    scalable solutions that meet your business needs and provide exceptional performance.
                </p>
                
                <div className="technologies-grid">
                    <div className="slide" style={{"--index": 1}}>
                        <div className="tech-logo-container">
                            <img src={react} alt="React.js" />
                        </div>
                        <h5>React.js</h5>
                    </div>
                    <div className="slide" style={{"--index": 2}}>
                        <div className="tech-logo-container">
                            <img src={node} alt="Node.js" />
                        </div>
                        <h5>Node.js</h5>
                    </div>
                    <div className="slide" style={{"--index": 3}}>
                        <div className="tech-logo-container">
                            <img src={go} alt="Golang" />
                    </div>
                        <h5>Golang</h5>
                    </div>
                    <div className="slide" style={{"--index": 4}}>
                        <div className="tech-logo-container">
                            <img src={Python} alt="Python" />
                    </div>
                        <h5>Python</h5>
                    </div>
                    <div className="slide" style={{"--index": 5}}>
                        <div className="tech-logo-container">
                            <img src={html} alt="HTML5" />
                    </div>
                        <h5>HTML5</h5>
                    </div>
                    <div className="slide" style={{"--index": 6}}>
                        <div className="tech-logo-container">
                            <img src={css} alt="CSS3" />
                    </div>
                        <h5>CSS3</h5>
                    </div>
                    <div className="slide" style={{"--index": 7}}>
                        <div className="tech-logo-container">
                            <img src={php} alt="PHP" />
                    </div>
                        <h5>PHP</h5>
                    </div>
                    <div className="slide" style={{"--index": 8}}>
                        <div className="tech-logo-container">
                            <img src={mysql} alt="MySQL" />
                    </div>
                        <h5>MySQL</h5>
                    </div>
                    <div className="slide" style={{"--index": 9}}>
                        <div className="tech-logo-container">
                            <img src={linux} alt="Linux" />
                    </div>
                        <h5>Linux</h5>
                    </div>
                </div>
            </div>
        </section>


         <section className="footer-section">
            <div className="footer-decorative-shape footer-shape-1"></div>
            <div className="footer-decorative-shape footer-shape-2"></div>
            <div className="footer-container">
                <div className="footer-top">
                    <div className="footer-logo">
                        <img src={logo} alt="All For One Tech Logo" />
                        <p className="tagline">
                            Transforming ideas into seamless digital realities.
                            <br />
                            Your vision, our expertise.
                        </p>
                    </div>
                    
                    <div className="footer-nav">
                        <div className="footer-nav-column">
                            <h3>Quick Links</h3>
                            <ul>
                                <li><Link to="/">Home</Link></li>
                                <li><Link to="/about">About Us</Link></li>
                                <li><Link to="/contact">Contact Us</Link></li>
                                <li><Link to="/terms">Terms & Conditions</Link></li>
                            </ul>
                        </div>

                        <div className="footer-nav-column">
                            <h3>Services</h3>
                            <ul>
                                <li>App Development</li>
                                <li>Web Development</li>
                                <li>IOT Development</li>
                                <li>AI/ML Development</li>
                                <li>Cyber Security</li>
                            </ul>
                        </div>

                        <div className="footer-nav-column">
                            <h3>Contact Us</h3>
                            <ul className="contact-details">
                                <li>
                                    <span className="icon">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                                            <polyline points="22,6 12,13 2,6"></polyline>
                                        </svg>
                                    </span>
                                    <span>allforonetech.in@gmail.com</span>
                                </li>
                                <li>
                                    <span className="icon">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                                        </svg>
                                    </span>
                                    <span>+91 9025486458</span>
                                </li>
                                <li>
                                    <span className="icon">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                                            <circle cx="12" cy="10" r="3"></circle>
                                        </svg>
                                    </span>
                                    <span>Chennai, Tamil Nadu, India</span>
                                </li>
                                <li className="social-icons">
                                    <a href="https://www.linkedin.com/company/allforonetech" aria-label="LinkedIn">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
                                        </svg>
                                    </a>

                                    <a href="https://github.com/ALL-FOR-ONE-TECH/" aria-label="GitHub">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.272.098-2.65 0 0 .84-.269 2.75 1.026A9.564 9.564 0 0 1 12 6.836c.85.004 1.705.114 2.504.336 1.909-1.295 2.747-1.026 2.747-1.026.546 1.378.202 2.397.1 2.65.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.417 22 12c0-5.523-4.477-10-10-10z" />
                                        </svg>
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                
                <div className="footer-bottom">
                    <div className="copyright">
                        <p>&copy; {new Date().getFullYear()} All For One Tech. All rights reserved.</p>
                    </div>
                    <div className="footer-policy-links">
                        <Link to="/privacy">Privacy Policy</Link>
                        <Link to="/terms">Terms of Service</Link>
                        <Link to="/cookie">Cookie Policy</Link>
                    </div>
                </div>
            </div>
        </section>
      
    </div>
  )
}

export default Home