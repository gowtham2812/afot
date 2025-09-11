import React from 'react';
import './TestSideNav.css';

const TestSideNav = () => {
  return (
    <div className="test-sidenav-container">
      <h1>SideNav Test Page</h1>
      <p>This page is for testing the mobile navigation component. The mobile navigation is opened via the menu button in the top-right corner.</p>
      <p>The navigation should appear from the right side of the screen when the button is clicked.</p>
      
      <div className="test-card">
        <h2>Features</h2>
        <ul>
          <li>Slide-in animation from the right</li>
          <li>Backdrop with blur effect</li>
          <li>Active state highlighting</li>
          <li>Close button</li>
          <li>Social media links</li>
          <li>Copyright footer</li>
        </ul>
      </div>
    </div>
  );
};

export default TestSideNav; 