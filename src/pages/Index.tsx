import React from 'react';
import Layout from '@/components/layout/Layout';
import HeroSection from '@/components/home/HeroSection';
import AboutPreview from '@/components/home/AboutPreview';
import RoomsPreview from '@/components/home/RoomsPreview';
import ServicesPreview from '@/components/home/ServicesPreview';
import ChatWidget from '@/components/home/ChatWidget';

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <AboutPreview />
      <RoomsPreview />
      <ServicesPreview />
      <ChatWidget />
    </Layout>
  );
};

export default Index;
