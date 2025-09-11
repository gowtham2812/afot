import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, useLocation } from 'react-router-dom';
import './App.css';
import Page from './page';
import SideNav from './New folder/SideNav';

// Error boundary component
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Error caught by error boundary:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '20px', textAlign: 'center' }}>
          <h2>Something went wrong.</h2>
          <button 
            onClick={() => window.location.reload()} 
            style={{ 
              padding: '10px 20px', 
              margin: '20px', 
              background: '#5e56e7', 
              color: 'white', 
              border: 'none', 
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            Reload Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

// This component will conditionally render the toggle button
const AppContent = () => {
  const [sidenavOpen, setSidenavOpen] = useState(false);
  const location = useLocation();

  const toggleSidenav = () => {
    setSidenavOpen(!sidenavOpen);
  };

  // Only show the sidenav and toggle button on the test-sidenav route
  const isTestRoute = location.pathname === '/test-sidenav';

  // Make sure AOS is initialized after component mounts
  useEffect(() => {
    // Force reflow to ensure proper rendering
    window.dispatchEvent(new Event('resize'));
  }, []);

  return (
    <div className="app-container">
      {isTestRoute && (
        <SideNav isOpen={sidenavOpen} onClose={() => setSidenavOpen(false)} />
      )}
      
      <div className="content-wrapper">
        {isTestRoute && (
          <button className="sidenav-toggle" onClick={toggleSidenav}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
            </svg>
          </button>
        )}
        <Page />
      </div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <ErrorBoundary>
        <AppContent />
      </ErrorBoundary>
    </Router>
  );
}

export default App;
