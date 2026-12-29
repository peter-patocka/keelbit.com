import React from 'react';
import './index.css';
import {
  BrowserRouter as Router,
  Routes,
  Route
} from 'react-router-dom';
// All pages
import Home from './pages/Home';
import Contact from './pages/Contact';

import NavBar from './components/Navbar/NavBar';
import ScrollProgress from './components/ScrollProgress';
import { useDocTitle } from './components/CustomHook';
import ScrollToTop from './components/ScrollToTop';
import { useRevealObserver } from './hooks/motion';

function App() {
  useRevealObserver();
  useDocTitle("Keelbit | IT software development and digital solutions provider");

  return (
    <Router>
      <ScrollToTop>
        <ScrollProgress />
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </ScrollToTop>
    </Router>
  );
}

export default App;
