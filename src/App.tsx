import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import EWasteInfo from './pages/EWasteInfo';
import EnvironmentalImpact from './pages/EnvironmentalImpact';
import HowToDispose from './pages/HowToDispose';
import RecyclingPoints from './pages/RecyclingPoints';
import Quiz from './pages/Quiz';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/que-es-ewaste" element={<EWasteInfo />} />
          <Route path="/impacto" element={<EnvironmentalImpact />} />
          <Route path="/como-reciclar" element={<HowToDispose />} />
          <Route path="/puntos-reciclaje" element={<RecyclingPoints />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/contacto" element={<Contact />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;