import React from 'react';
import './index.css';

import AboutMe from './components/AboutMe';
import Education from './components/Education';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  return (
    <div className="p-6">
      <h1 className="text-5xl text-green-500 font-bold text-center">
        Realyn Dela Cruz Portfolio
      </h1>

      <AboutMe />
      <Education />
      <Experience />
      <Skills />
      <Contact />
    </div>
  );
}

export default App;