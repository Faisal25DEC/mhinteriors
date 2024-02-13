import BedroomDesign from 'pages/BedroomDesign/BedroomDesign';
import ContactUs from 'pages/ContactUs/ContactUs';
import Design from 'pages/Design/Design';
import Home from 'pages/Home/Home';
import KitchenDesign from 'pages/KitchenDesign/KitchenDesign';
import WardrobeDesign from 'pages/WardrobeDesign/WardrobeDesign';
import React from 'react';
import { Routes, Route } from 'react-router-dom';

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/design" element={<Design />} />
    <Route path="/design/kitchen" element={<KitchenDesign />} />
    <Route path="/design/bedroom" element={<BedroomDesign />} />
    <Route path="/design/wardrobe" element={<WardrobeDesign />} />
    <Route path="/contact-us" element={<ContactUs />} />
  </Routes>
);

export default AppRoutes;
