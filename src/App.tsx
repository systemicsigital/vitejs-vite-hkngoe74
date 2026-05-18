import React, { useState, useEffect } from 'react';
import Navbar from './components/layout/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Footer from './components/layout/Footer';

function App() {
  const [page, setPage] = useState('home');

  // ✅ ONLY ADDED THIS - Scroll to top when page changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'white' }}>
      <Navbar onNavigate={setPage} currentPage={page} />
      <main style={{ paddingTop: '140px' }}>
        {page === 'home' && <Home onNavigate={setPage} />}
        {page === 'about' && <About onNavigate={setPage} />}
        {page === 'services' && <Services onNavigate={setPage} />}
        {page === 'contact' && <Contact onNavigate={setPage} />}
        {page === 'privacy' && <Privacy onNavigate={setPage} />}
        {page === 'terms' && <Terms onNavigate={setPage} />}
      </main>
      <Footer onNavigate={setPage} />
    </div>
  );
}

export default App;