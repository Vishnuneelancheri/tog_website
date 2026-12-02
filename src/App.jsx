import { useState } from 'react';
import Nav from './components/Nav.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './pages/HomePage.jsx';
import ServicesPage from './pages/ServicesPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ProjectsPage from './pages/ProjectsPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import { useSiteConfig } from './hooks/useSiteConfig.js';
import { COLORS } from './styles/tokens.js';

export default function App() {
  const [page, setPage] = useState('home');
  const config = useSiteConfig();

  const goto = (p) => {
    setPage(p);
    window.scrollTo(0, 0);
  };
  const goHome = () => goto('home');
  const goServices = () => goto('services');
  const goAbout = () => goto('about');
  const goProjects = () => goto('projects');
  const goContact = () => goto('contact');

  return (
    <div style={{ fontFamily: "'Rubik', sans-serif", background: COLORS.bg, color: COLORS.cream, overflowX: 'clip', minHeight: '100vh' }}>
      <Nav isHome={page === 'home'} goHome={goHome} goProjects={goProjects} goAbout={goAbout} goServices={goServices} goContact={goContact} />

      {page === 'home' && (
        <HomePage goProjects={goProjects} goServices={goServices} goAbout={goAbout} goContact={goContact} showreelUrl={config.showreelUrl} />
      )}
      {page === 'services' && <ServicesPage goAbout={goAbout} goContact={goContact} />}
      {page === 'about' && <AboutPage goContact={goContact} />}
      {page === 'projects' && <ProjectsPage projectVideos={config.projectVideos} />}
      {page === 'contact' && <ContactPage />}

      <Footer goHome={goHome} goProjects={goProjects} goAbout={goAbout} goServices={goServices} goContact={goContact} />
    </div>
  );
}
