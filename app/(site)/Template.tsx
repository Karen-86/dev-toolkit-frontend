'use client'

import React from "react";
import { useGlobalContext } from "@/context/context";

const Template = () => {
  const context = useGlobalContext();

  const { state } = context;
  console.log(state, 'global state');
  
  return (
    <main className="home-page">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
    </main>
  );
};

const HeroSection = () => {
  return (
    <section className="hero sm:min-h-[100vh] pt-[80px] pb-[80px] flex">
      <div className="container flex-1 flex items-center justify-center">
        <h1 className="text-6xl">Title</h1>
      </div>
    </section>
  );
};
const AboutSection = () => {
  return (
    <section className="about">
      <div className="container">
        <h2 className="about-title text-3xl font-bold mb-3">About Section</h2>
        <p className="about-description ">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Tenetur, explicabo!</p>
      </div>
    </section>
  );
};
const ServicesSection = () => {
  return (
    <section className="services">
      <div className="container">
        <h2 className="services-title text-3xl font-bold mb-3">Services Section</h2>
        <p className="services-description ">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Tenetur, explicabo!</p>
      </div>
    </section>
  );
};

export default Template;
