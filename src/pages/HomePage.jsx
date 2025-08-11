import React from 'react';
import { useNavigate } from 'react-router-dom';

import Button from '../components/Button/Button';
import RsCardList from '../components/Residence/RsCardList';
import Footer from '../components/Home/Footer';
import PodcastCardList from '../components/Podcast/PodcastCardList';
import PressCardList from '../components/Presse/PressCardList';
import SocialMediaGallery from '../components/SocialMedia/SocialMediaGallery';
import HeroH from '../components/Home/HeroH';

const HomePage = () => {
  const navigate = useNavigate();

  const goToSalesPage = () => navigate('/sale-listings');
  const goToLeasePage = () => navigate('/lease-listings');
  const goOurPod = () => navigate('/all-pod');

  return (
    <div>
      
      <HeroH />

      {/* AboutUs Section */}
      <div className='flex flex-col justify-center items-center bg-[#E4DFDC] px-12 py-0 '>
        <h1 className='font-cormorant cutom-taille-2 mb-20 mt-5'>YOUR LUXURY REAL ESTATE PARTNERS</h1>
        <div className='flex justify-start max-w-full gap-5 max-h-2/3 mb-20'>
          <div className='w-1/2 px-8 pr-12'>
            <img className='w-full h-auto' src="/aboutsection.jpg" alt="luxury real state" />
          </div>
          <div className='w-1/2 flex flex-col mt-7 '>
            <h3 className='font-mulish cutom-taille-12'>ABOUT US</h3>
            <h1 className='font-cormorant cutom-taille-2 mb-4'>A REAL ESTATE <br /> TEAM YOU CAN <br /> TRUST</h1>
            <p className='font-mulish cutom-taille-3 mb-4'>
              URBANVISTA is a luxury boutique real <br /> estate company based in Dubai, dedicated to <br />
              providing exceptional real estate services <br /> throughout the UAE. Founded by ouma and <br />
              fedia, our company aims to revolutionize the <br /> industry with a fresh and tailored approach.
            </p>
            <Button label="MORE ABOUT US" color="dark" />
          </div>
        </div>
      </div>

      {/* card Sale List */}
      <div className="flex flex-col w-full px-4 py-12 items-center bg-[#FFFFFF]">
        <h1 className="font-mulish cutom-taille-12 mb-6">REAL ESTATE</h1>
        <h1 className="cutom-taille-2 font-cormorant mb-12">LUXURY PROPERTIES TO SALE</h1>
        <div className='max-w-full mb-12'>
          <RsCardList section="sale" />
        </div>
        <Button label="VIEW ALL LISTINGS" color="dark" onClick={goToSalesPage} />
      </div>

      {/* cardList Lease */}
      <div className="flex flex-col w-full px-4 py-12 items-center bg-[#FFFFFF]">
        <h1 className="font-mulish cutom-taille-12 mb-6">REAL ESTATE</h1>
        <h1 className="cutom-taille-2 font-cormorant mb-12">LUXURY PROPERTIES TO LEASE</h1>
        <div className='max-w-full mb-12'>
          <RsCardList section="lease" />
        </div>
        <Button label="VIEW ALL LISTINGS" color="dark" onClick={goToLeasePage} />
      </div>

      {/* cardList Podcast */}
      <div className="flex flex-col w-full px-4 py-12 items-center bg-[#E4DFDC]">
        <h1 className="font-mulish cutom-taille-12 mb-6">MEDIA UPDATES</h1>
        <h1 className="cutom-taille-2 font-cormorant mb-12">OUR PODCAST</h1>
        <div className='max-w-full mb-12'>
          <PodcastCardList />
        </div>
        <Button label="SEE OUR PODCAST" color="dark" onClick={goOurPod} />
      </div>

      {/* cardList Press */}
<div className="flex flex-col w-full px-4 py-12 bg-[#E4DFDC]">
  {/* Titre centré */}
  <div className="w-full flex flex-col items-center">
    <h1 className="cutom-taille-2 font-cormorant mb-12">IN THE PRESS</h1>
  </div>

  {/* Carte alignée à gauche */}
  <div className="w-full flex flex-col items-start  max-w-full mx-19 mb-12">
    <PressCardList />
  </div>
</div>

      {/* Social media */}
      <SocialMediaGallery />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default HomePage;
