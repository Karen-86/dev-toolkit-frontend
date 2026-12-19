"use client";

import React from "react";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";

const ContentfulTemplate = ({
  heroSection = null,
  aboutSection = null,
  productsSection = null,
  products = [],
}: any) => {
  
  if (!heroSection || !aboutSection || !productsSection)
    return (
      <main>
        <section>
          <div className="container">
            <h2 className="text-6xl">No Data</h2>
          </div>
        </section>
      </main>
    );

  return (
    <main className="">
      <section className="hero sm:min-h-[100vh] pt-[80px] pb-[80px] flex border">
        <div className="container  flex-1 flex items-center justify-center">
          <img className="absolute top-0 left-0 w-full h-full -z-1" src={heroSection.cover.fields.file.url} alt="" />
          <div className="hero-content text-center">
            <h1 className="hero-title text-6xl mb-[2rem]">{heroSection.title}</h1>
            <div className="hero-description text-xl mb-[1rem] text-white/90 max-w-[460px] mx-auto">
              {documentToReactComponents(heroSection.description)}
            </div>
          </div>
        </div>
      </section>

      <section className="">
        <div className="container">
          <h2 className="about-title text-3xl mb-[1rem]">{aboutSection.title}</h2>
          <div className="about-description text-gray-500 mb-[1rem] max-w-[600px]">
            {documentToReactComponents(aboutSection.description)}
          </div>
        </div>
      </section>

      <section className="bg-gray-50">
        <div className="container">
          <h2 className="products-title text-3xl mb-[1rem]">{productsSection.title}</h2>
          <div className="products-description text-gray-500 mb-[3rem] max-w-[600px] ">
            {documentToReactComponents(productsSection.description)}
          </div>
          <div className="products-list flex flex-wrap gap-[15px]">
            {!products.length
              ? "Empty"
              : products.map((item: any) => {
                  return (
                    <div key={item.id} className="flex-1 card product-card p-3 pb-7 rounded-lg shadow-lg border">
                      <div className="card-image pt-[100%] relative mb-[1rem] min-w-[300px]">
                        <img
                          className="absolute top-0 left-0 w-full h-full object-cover rounded-lg"
                          src={item.image.fields.file.url}
                          alt=""
                        />
                      </div>
                      <h4 className="text-xl">{item.title}</h4>
                      <p>{item.description}</p>
                    </div>
                  );
                })}
          </div>
        </div>
      </section>
    </main>
  );
};

export default ContentfulTemplate;
