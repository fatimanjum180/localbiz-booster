import React from 'react';
import Header from './../components/Header.jsx';
import HeroSection from './../components/HeroSection';
import About from './../components/About';
import MenuSection from './../components/MenuSection.jsx';
import ReviewSction from './../components/ReviewSction';
import DeliveryInfo from './../components/DeliveryInfo.jsx';
import Footer from './../components/Footer.jsx';

const HomeChefPage = () => {
  return (
    <div>
      <Header/>
      <HeroSection />
      <About />
      <MenuSection />
      <ReviewSction />
      <DeliveryInfo />  
      <Footer />   
      
    </div>
  );
};

export default HomeChefPage;
