import React from 'react';
import { Route, Routes, BrowserRouter } from 'react-router-dom';

import HomePage from './pages/HomePage';
import OurStory from './pages/OurStory';
import Floating from '../src/components/contact/Floating';
import ContactPage from './pages/ContactPage';
import ServicePageOne from './pages/ServicePageOne';
import ServicePageTwo from './pages/ServicePageTwo';
import PressArticle from './pages/PressArticle';
import OurPodcast from './pages/OurPodcast';
import AllForSale from './pages/AllForSale';
import AllCom from './pages/AllCom';
import AllForLease from './pages/AllForLease';
import AllRes from './pages/AllRes';

const App = () => {
  return (
    <BrowserRouter>
      {/* Floating visible sur toutes les routes */}
      <Floating />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/ourstory" element={<OurStory />} />
        <Route path="/contactPage" element={<ContactPage />} />
        <Route path="/servicePageOne" element={<ServicePageOne />} />
        <Route path="/servicePageTwo" element={<ServicePageTwo />} />
        <Route path="/pressArticle" element={<PressArticle />} />
        <Route path="/ourPodcast" element={<OurPodcast />} />
        <Route path="/allForSale" element={<AllForSale />} />
        <Route path="/allForLease" element={<AllForLease />} />
        <Route path="/allRes" element={<AllRes />} />
        <Route path="/allCom" element={<AllCom />} />
        <Route path="/sale-listings" element={<AllForSale />} />
        <Route path="/lease-listings" element={<AllForLease />} />
        <Route path="/all-pod" element={<OurPodcast />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
