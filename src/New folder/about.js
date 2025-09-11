import React, { useEffect, useState } from 'react'
import './about.css'
import karthikeyan from '../assets/images/karthikeyan.jpg'
import kalanithi from '../assets/images/Kalanithi.jpeg'
import gowtham from '../assets/images/Gowtham.png'
import krishna from '../assets/images/Krishna.jpeg'
import mukunth from '../assets/images/Mukunth.png'

function About() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if the device is mobile
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    // Run on mount
    checkIfMobile();
    
    // Listen for resize events
    window.addEventListener('resize', checkIfMobile);
    
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
    
    // Add animation classes with delay
    const animateElements = () => {
      const elements = document.querySelectorAll('.mission, .vision, .approach-step, .team-member');
      elements.forEach((element, index) => {
        setTimeout(() => {
          element.classList.add('animate-in');
        }, isMobile ? 100 * index : 150 * index);
      });
    };
    
    // Run animation after a short delay
    setTimeout(animateElements, isMobile ? 200 : 300);
    
    // Add intersection observer for revealing elements when scrolled into view
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);
    
    // Observe approach steps and team members for better mobile performance
    const lazyElements = document.querySelectorAll('.approach-step, .team-member');
    lazyElements.forEach(element => {
      observer.observe(element);
    });
    
    return () => {
      window.removeEventListener('resize', checkIfMobile);
      observer.disconnect();
    };
  }, [isMobile]);

  return (
    <div className='main-about'>
      <section>
        <div className="about-1">
          <div className="blob-1"></div>
          <div className="blob-2"></div>
          <div className="about-banner-content">
            <h1>About All For One Tech</h1>
            <p className="banner-subtitle">Innovative Solutions for Digital Transformation</p>
          </div>
        </div>
      </section>
      
      <section>
        <div className="about-2">
          <div className="container">
            {/* Company Info Section */}
            <div className="company-section">
              <h2>Who We Are</h2>
              <p>All For One Tech is a modern technology company specializing in innovative solutions across web development, mobile applications, IoT, and artificial intelligence. Founded with a vision to transform ideas into impactful digital experiences, we combine technical expertise with creative problem-solving to deliver exceptional results for our clients.</p>
              
              <div className="mission-vision">
                <div className="mission">
                  <h3>Our Mission</h3>
                  <p>To empower businesses and individuals through accessible, cutting-edge technology solutions that drive growth and innovation.</p>
                </div>
                <div className="vision">
                  <h3>Our Vision</h3>
                  <p>To be the leading technology partner known for excellence, creativity, and transformative digital solutions that shape the future.</p>
                </div>
              </div>
            </div>
            
            {/* Our Approach Section - Improved */}
            <div className="approach-section">
              <h2>Our Development Approach</h2>
              <p className="approach-intro">We follow a systematic and collaborative process to deliver high-quality solutions that exceed expectations and create lasting value for your business.</p>
              
              <div className="approach-steps">
                <div className="approach-step">
                  <div className="step-number">1</div>
                  <div className="step-content">
                    <h3>Discovery & Analysis</h3>
                    <p>We begin with a deep dive into your business requirements, conducting stakeholder interviews, market research, and competitive analysis to fully understand your goals and challenges.</p>
                  </div>
                </div>
                
                <div className="approach-step">
                  <div className="step-number">2</div>
                  <div className="step-content">
                    <h3>Strategic Planning</h3>
                    <p>Our team develops a comprehensive roadmap with detailed technology stack recommendations, architecture design, and project timelines to align with your business objectives.</p>
                  </div>
                </div>
                
                <div className="approach-step">
                  <div className="step-number">3</div>
                  <div className="step-content">
                    <h3>Design & Prototyping</h3>
                    <p>We create user-centered designs and interactive prototypes that visualize the final product, allowing for early feedback and refinements before development begins.</p>
                  </div>
                </div>
                
                <div className="approach-step">
                  <div className="step-number">4</div>
                  <div className="step-content">
                    <h3>Agile Development</h3>
                    <p>Using agile methodologies, our engineering team builds your solution with regular iterations, continuous integration, and frequent client collaboration to ensure flexibility and quality.</p>
                  </div>
                </div>
                
                <div className="approach-step">
                  <div className="step-number">5</div>
                  <div className="step-content">
                    <h3>Testing & Refinement</h3>
                    <p>Our rigorous QA process includes automated and manual testing across multiple devices and environments to ensure your solution is robust, secure, and performs optimally.</p>
                  </div>
                </div>
                
                <div className="approach-step">
                  <div className="step-number">6</div>
                  <div className="step-content">
                    <h3>Deployment & Support</h3>
                    <p>We manage the seamless launch of your solution with comprehensive documentation, user training, and ongoing maintenance and support to ensure long-term success.</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Team Section - Fixed display issues */}
            <div className="team-section">
              <h2>Our Expert Team</h2>
              <p className="team-intro">Meet the talented professionals behind our innovative solutions. Our diverse team combines creativity with technical expertise to deliver exceptional results.</p>
              <div className="team-container">
                <div className="team-member">
                  <div className="image-div"><img src={karthikeyan} alt="Karthikeyan" /></div>
                  <div className="member-info">
                    <h3>KARTHIKEYAN</h3>
                    <span className="member-role">FOUNDER</span>
                    <p>An app developer designs and builds software applications for mobile or desktop platforms, focusing on functionality and user experience.</p>
                  </div>
                </div>

                <div className="team-member">
                  <div className="image-div"><img src={mukunth} alt="Mukunth J" /></div>
                  <div className="member-info">
                    <h3>MUKUNTH J</h3>
                    <span className="member-role">IOT DEVELOPER</span>
                    <p>An IoT developer designs and builds systems that connect and manage devices over the internet, enabling data exchange and automation.</p>
                  </div>
                </div>

                <div className="team-member">
                  <div className="image-div"><img src={gowtham} alt="Gowtham S" /></div>
                  <div className="member-info">
                    <h3>GOWTHAM S</h3>
                    <span className="member-role">BACKEND DEVELOPER</span>
                    <p>A backend developer manages server-side components, focusing on database, server logic, and performance to ensure smooth application functionality.</p>
                  </div>
                </div>

                <div className="team-member">
                  <div className="image-div"><img src={kalanithi} alt="Kalanithiselvan G" /></div>
                  <div className="member-info">
                    <h3>KALANITHISELVAN G</h3>
                    <span className="member-role">FRONTEND DEVELOPER</span>
                    <p>A frontend developer builds the visual and interactive elements of websites and applications, ensuring an engaging user experience.</p>
                  </div>
                </div>

                <div className="team-member">
                  <div className="image-div"><img src={krishna} alt="Krishna" /></div>
                  <div className="member-info">
                    <h3>KRISHNA</h3>
                    <span className="member-role">APP DEVELOPER</span>
                    <p>An app developer designs and builds software applications for mobile or desktop platforms, focusing on functionality and user experience.</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* CTA Section */}
            <div className="cta-section">
              <div className="cta-content">
                <h2>Ready to Transform Your Ideas Into Reality?</h2>
                <p>Let's collaborate to create innovative digital solutions for your business.</p>
                <a href="/contact" className="cta-button">Contact Us Today</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About