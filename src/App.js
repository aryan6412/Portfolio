import './App.css';
import React from 'react';
import First from './component/first';
import SkillSection from './component/skillsection';
import ProjectSection from './component/projectSection';
import ContactSection from './component/contactSection';


function App() {
  return (
    <div className=" bady portfolio-app position-relative overflow-hidden text-light">
      <div className="background-orbs">
        <div className="background-orb background-orb-top"></div>
        <div className="background-orb background-orb-bottom"></div>
      </div>

      <main  className="container-xxl position-relative py-4 py-lg-5">
        <First/>
        <SkillSection/>
        <ProjectSection/>
      
      </main>
     <ContactSection/>
    </div>

  );
}

export default App;
