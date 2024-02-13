import React from 'react';
import InfiniteHorizontalScroll from 'components/InfniteHorizontalScroll/InfiniteHorizontalScroll';
import CustomSwiper from 'components/Swiper/Swiper';
import { SwiperSlide } from 'swiper/react';
import Footer from 'components/Footer/Footer';
import WCU1 from 'assets/Icons/Home/WhyChooseUs/WCU1';
import Hero from './_components/Hero/Hero';
import DesignerForm from './_components/DesignerForm/DesignerForm';
import HomeSwipers from './_components/HomeSwipers/HomeSwipers';
import Estimates from './_components/Estimates/Estimates';
import { swiperContent1, swiperContent2 } from '.';

const Home = () => (
  <div className="w-full mt-[68px]">
    <Hero />
    <DesignerForm />
    <div className="flex flex-col gap-[5px] pt-[20px]">
      <h1 className="text-center font-medium text-[18px]">Why Choose Us</h1>
      <InfiniteHorizontalScroll>
        <WCU1 />
      </InfiniteHorizontalScroll>
    </div>

    <HomeSwipers swiperContent={swiperContent1} title="End-to-End Offerings" />
    <HomeSwipers
      swiperContent={swiperContent2}
      title="Modular Kitchen Designs"
    />
    <HomeSwipers swiperContent={swiperContent1} title="Wardrobe Designs" />
    <HomeSwipers swiperContent={swiperContent2} title="Living Room Designs" />
    <Estimates />
  </div>
);

export default Home;
