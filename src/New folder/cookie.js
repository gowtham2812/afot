import React from 'react';
import './cookie.css'; 
import afotlogo3 from '../assets/images/AfotLogo20F8259Dc801E95Ae3E7311.png'

function CookiePolicy() {
    return (
      <div className="cookie-page">    
        <div className="upper">
          <h1>Cookie Policy</h1>
          <p>At ALL FOR ONE TECH (AFOT), we use cookies to enhance your browsing experience. This Cookie Policy explains how we use cookies and similar technologies on our website.</p>
        </div>
      
        <div className="policy-container">
          <img src={afotlogo3} alt="ALL FOR ONE TECH Logo" /> 
  
          <ol className="policy-list">
            <li>
              <strong>What Are Cookies?</strong>
              <ul>
                <li>
                  Cookies are small text files that are stored on your device (computer, tablet, or mobile) when you visit our website. They help us recognize your device and remember certain information about your visit, such as your preferences and actions on our site.
                </li>
              </ul>
            </li>
            
            <li>
              <strong>Types of Cookies We Use</strong>
              <ul>
                <li>
                  <strong>Essential Cookies:</strong> These cookies are necessary for the website to function properly. They enable basic functions like page navigation and access to secure areas of the website.
                </li>
                <li>
                  <strong>Preference Cookies:</strong> These cookies allow us to remember choices you make and provide enhanced, more personal features. They may be set by us or by third-party providers whose services we have added to our pages.
                </li>
                <li>
                  <strong>Analytics Cookies:</strong> These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously. This helps us improve our website.
                </li>
                <li>
                  <strong>Marketing Cookies:</strong> These cookies are used to track visitors across websites. The intention is to display ads that are relevant and engaging for the individual user.
                </li>
              </ul>
            </li>
            
            <li>
              <strong>How We Use Cookies</strong>
              <ul>
                <li>
                  We use cookies for various purposes, including:
                  <ul>
                    <li>Enhancing your browsing experience</li>
                    <li>Remembering your preferences</li>
                    <li>Analyzing how our website is used</li>
                    <li>Personalizing content and advertisements</li>
                    <li>Providing social media features</li>
                  </ul>
                </li>
              </ul>
            </li>
            
            <li>
              <strong>Third-Party Cookies</strong>
              <ul>
                <li>
                  Some cookies are placed by third parties on our website. These third parties may include analytics providers, advertising networks, and social media platforms. These cookies enable these third parties to track your activity across various websites.
                </li>
              </ul>
            </li>
            
            <li>
              <strong>Managing Cookies</strong>
              <ul>
                <li>
                  Most web browsers allow you to control cookies through their settings. You can usually find these settings in the "Options" or "Preferences" menu of your browser. To understand these settings, the following links may be helpful:
                  <ul>
                    <li>Cookie settings in Chrome</li>
                    <li>Cookie settings in Firefox</li>
                    <li>Cookie settings in Internet Explorer</li>
                    <li>Cookie settings in Safari</li>
                  </ul>
                </li>
              </ul>
            </li>
            
            <li>
              <strong>Disabling Cookies</strong>
              <ul>
                <li>
                  If you disable cookies, please note that some parts of our website may not function properly. Certain features and services may be affected.
                </li>
              </ul>
            </li>
            
            <li>
              <strong>Changes to Our Cookie Policy</strong>
              <ul>
                <li>
                  We may update this Cookie Policy from time to time to reflect changes in technology, regulation, or our business practices. Any changes will be posted on this page, and if significant changes are made, we will provide a more prominent notice.
                </li>
              </ul>
            </li>
            
            <li>
              <strong>Contact Us</strong>
              <ul>
                <li>
                  If you have any questions or comments about our Cookie Policy, please contact us at: <br /><br />
                  Gmail: allforonetech.in@gmail.com
                </li>
              </ul>
            </li>
          </ol>
        </div>
      </div>
    );
}

export default CookiePolicy; 