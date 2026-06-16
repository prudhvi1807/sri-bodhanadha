import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './index.css';
import './App.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Annadanam = lazy(() => import('./pages/Annadanam'));
const Seva = lazy(() => import('./pages/Seva'));
const SpiritualPrograms = lazy(() => import('./pages/SpiritualPrograms'));
const Events = lazy(() => import('./pages/Events'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Donations = lazy(() => import('./pages/Donations'));
const GuruParampara = lazy(() => import('./pages/GuruParampara'));
const Contact = lazy(() => import('./pages/Contact'));
const Books = lazy(() => import('./pages/Books'));
const ThankYou = lazy(() => import('./pages/ThankYou'));

const Loading = () => (
  <div className="loading-screen">
    <div className="loading-om">🕉</div>
    <p>Loading...</p>
  </div>
);

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="app-container">
        <Navbar />
        <main className="main-content">
          <Suspense fallback={<Loading />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/annadanam" element={<Annadanam />} />
              <Route path="/seva" element={<Seva />} />
              <Route path="/spiritual-programs" element={<SpiritualPrograms />} />
              <Route path="/events" element={<Events />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/donations" element={<Donations />} />
              <Route path="/donate" element={<Donations />} />
              <Route path="/guru-parampara" element={<GuruParampara />} />
              <Route path="/books" element={<Books />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/thank-you" element={<ThankYou />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
