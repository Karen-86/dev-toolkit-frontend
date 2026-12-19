"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel } from "@/components/index";
import LOCAL_DATA from "@/constants/localData";

const { flowers, mountains, waterfall, trees } = LOCAL_DATA.images;

type ItemProps = {
  cover?: string;
  name?: string;
};

type CustomCardProps = {
  item: ItemProps;
  index: number;
};
const CustomCard = ({ item = {}, index = 0 }: CustomCardProps) => {
  return (
    <Card>
      <CardContent className="flex aspect-square items-center justify-center p-1">
        {!Object.keys(item).length && <span className="text-2xl font-semibold">{index + 1}</span>}

        <img className="h-full w-full object-cover rounded-md" src={item.cover} />
      </CardContent>
    </Card>
  );
};

const Content = () => {
  return (
    <main className=" pt-[200px]">
      <section className="">
        <div className="container">
          <h2 className="text-4xl">Carousel</h2>
          <br />
          <br />

          <Carousel
            className="custom-carousel"
            autoplay={true}
            items={[
              { cover: flowers },
              { cover: mountains },
              { cover: waterfall },
              { cover: trees },
              { cover: trees },
              { cover: trees },
            ]}
          >
            {({ item, index }) => <CustomCard item={item} index={index} />}
          </Carousel>
          {/* <Carousel className="custom-carousel" itemClassName="md:basis-1/2 lg:basis-1/4"/> */}
        </div>
      </section>
    </main>
  );
};

export default Content;
