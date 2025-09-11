import React from 'react';
import './privacy.css'; 
import afotlogo3 from '../assets/images/AfotLogo20F8259Dc801E95Ae3E7311.png'

function PrivacyPolicy() {
    return (
      <div className="privacy-page">    
        <div className="upper">
          <h1>Privacy Policy</h1>
          <p>At ALL FOR ONE TECH (AFOT), we are committed to protecting your privacy. This Privacy Policy outlines how we collect, use, and safeguard your personal information.</p>
        </div>
      
        <div className="policy-container">
          <img src={afotlogo3} alt="ALL FOR ONE TECH Logo" /> 
  
          <ol className="policy-list">
            <li>
              <strong>Information Collection</strong>
              <ul>
                <li>
                  We collect information that you provide to us voluntarily when you register, make a purchase, or communicate with us. This may include your name, email address, billing information, and any other details necessary for the completion of transactions or services.
                </li>
              </ul>
            </li>
            
            <li>
              <strong>Use of Information</strong>
              <ul>
                <li>
                  The information collected is used to process orders, provide customer support, send updates, and improve our services. We do not share your personal information with third parties except as necessary to fulfill your request or comply with legal obligations.
                </li>
              </ul>
            </li>
            
            <li>
              <strong>Data Security</strong>
              <ul>
                <li>
                  We implement robust security measures to protect your personal information from unauthorized access, disclosure, alteration, or destruction. However, no method of transmission over the internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
                </li>
              </ul>
            </li>
            
            <li>
              <strong>Cookies</strong>
              <ul>
                <li>
                  Our website uses cookies to enhance user experience. Cookies are small files that are stored on your device when you visit our website. You can choose to disable cookies through your browser settings, but this may affect the functionality of our website.
                </li>
              </ul>
            </li>
            
            <li>
              <strong>Data Retention</strong>
              <ul>
                <li>
                  We retain personal data only for as long as necessary to fulfill the purposes for which it was collected or as required by law.
                </li>
              </ul>
            </li>
            
            <li>
              <strong>Data Breach Response</strong>
              <ul>
                <li>
                  In the event of a data breach, we will notify affected individuals as required by law and take immediate steps to mitigate the impact and prevent future breaches.
                </li>
              </ul>
            </li>
            
            <li>
              <strong>Third-Party Links</strong>
              <ul>
                <li>
                  Our website may contain links to third-party websites. We are not responsible for the privacy practices of these websites and encourage you to read their privacy policies.
                </li>
              </ul>
            </li>
            
            <li>
              <strong>Children's Privacy</strong>
              <ul>
                <li>
                  Our services are not intended for individuals under the age of 18. We do not knowingly collect personal information from children. If we become aware that we have collected personal information from a child without parental consent, we will take steps to remove that information.
                </li>
              </ul>
            </li>
            
            <li>
              <strong>Your Rights</strong>
              <ul>
                <li>
                  Depending on your location, you may have the right to access, correct, delete, or restrict the processing of your personal information. To exercise these rights, please contact us using the information provided below.
                </li>
              </ul>
            </li>
            
            <li>
              <strong>Updates to This Policy</strong>
              <ul>
                <li>
                  We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. We will notify you of any significant changes by posting the new policy on our website.
                </li>
              </ul>
            </li>
            
            <li>
              <strong>Governing Law</strong>
              <ul>
                <li>
                  This Privacy Policy is governed by the laws of India, specifically the state of Tamil Nadu. Any disputes arising under this policy will be resolved in accordance with these laws.
                </li>
              </ul>
            </li>
            
            <li>
              <strong>Contact Information</strong>
              <ul>
                <li>
                  If you have any questions or concerns about this Privacy Policy or our data practices, please contact us at: <br /><br />
                  Gmail: allforonetech.in@gmail.com
                </li>
              </ul>
            </li>
          </ol>
        </div>
      </div>
    );
}

export default PrivacyPolicy; 