'use client'

import React from "react";
import {} from "@/components/index";

const Template = () => {

  return (
    <main className="home-page">
      <HeroSection />
      <ShowcaseSection />
    </main>
  );
};

const HeroSection = () => {
  return (
    <div className="hero sm:min-h-[100vh] pt-[80px] pb-[80px] flex">
      <div className="container flex-1 flex items-center justify-center">
        <h1 className="text-6xl">Title</h1>
      </div>
    </div>
  );
};
const ShowcaseSection = () => {
  return (
    <section className="about">
      <div className="container">
        <h2 className="about-title text-3xl font-bold mb-3">Showcase Section</h2>
        <p className="about-description ">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Tenetur, explicabo!</p>
      </div>
    </section>
  );
};


export default Template;
