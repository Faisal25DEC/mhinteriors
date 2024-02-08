import React from 'react';
import InfiniteHorizontalScroll from 'components/InfniteHorizontalScroll/InfiniteHorizontalScroll';
import CustomSwiper from 'components/Swiper/Swiper';
import { SwiperSlide } from 'swiper/react';
import SS1 from 'assets/Images/Home/SwiperSection1/SS1.jpg';
import Footer from 'components/Footer/Footer';
import Hero from './_components/Hero/Hero';
import DesignerForm from './_components/DesignerForm/DesignerForm';
import HomeSwipers from './_components/HomeSwipers/HomeSwipers';
import Estimates from './_components/Estimates/Estimates';

const swiperContent = [
  {
    title: 'title',
    img: SS1,
  },
  {
    title: 'title',
    img: SS1,
  },
  {
    title: 'title',
    img: SS1,
  },
  {
    title: 'title',
    img: SS1,
  },
  {
    title: 'title',
    img: SS1,
  },
  {
    title: 'title',
    img: SS1,
  },
  {
    title: 'title',
    img: SS1,
  },
  {
    title: 'title',
    img: SS1,
  },
  {
    title: 'title',
    img: SS1,
  },
];
const Home = () => (
  <div className="w-full mt-[68px]">
    <Hero />
    <DesignerForm />
    <div className="flex flex-col gap-[5px] pt-[20px]">
      <h1 className="text-center font-medium text-[18px]">Why Choose Us</h1>
      <InfiniteHorizontalScroll />
    </div>

    <HomeSwipers swiperContent={swiperContent} />
    <HomeSwipers swiperContent={swiperContent} />
    <HomeSwipers swiperContent={swiperContent} />
    <HomeSwipers swiperContent={swiperContent} />
    <Estimates />
  </div>
);

export default Home;
