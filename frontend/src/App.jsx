import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import FeaturesSection from './components/FeaturesSection';
import QueryForms from './components/QueryForms';
import Footer from './components/Footer';
import ChocolateRain from './components/ChocolateRain';
import LocationsSection from './components/LocationsSection';
import HowToUseSection from './components/HowToUseSection';
import HowToUseVideoSection from './components/HowToUseVideoSection';


export default function App() {
  return (
    <div className="relative min-h-screen">
      <ChocolateRain />
      <Navbar />
      <Hero />
      <HowToUseSection />
      <HowToUseVideoSection />
      <ProblemSection />
      <FeaturesSection />
      <LocationsSection />
      <QueryForms />
      <Footer />
    </div>
  );
}