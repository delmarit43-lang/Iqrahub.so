import Navbar from './Navbar';
import Footer from './Footer';
import { useEffect, useState } from 'react';

export default function WebsiteLayout({ children }) {
  const [theme, setTheme] = useState(() =>
    typeof window !== 'undefined' ? localStorage.getItem('iqrahub-theme') || 'light' : 'light'
  );

  useEffect(() => {
    const handleThemeChange = (event) => {
      setTheme(event.detail || localStorage.getItem('iqrahub-theme') || 'light');
    };
    window.addEventListener('iqrahub-theme-change', handleThemeChange);
    return () => window.removeEventListener('iqrahub-theme-change', handleThemeChange);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.iqraTheme = theme;
  }, [theme]);

  return (
    <div className="iqra-website" data-theme={theme}>
      {/* Unified Navbar */}
      <Navbar />
      
      {/* Page Content */}
      <main className="flex-1 relative z-10">
        {children}
      </main>
      
      {/* Grounded Footer */}
      <Footer theme={theme} />
    </div>
  );
}
