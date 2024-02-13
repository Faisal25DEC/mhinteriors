import CustomSwiper from 'components/Swiper/Swiper';
import { SwiperSlide } from 'swiper/react';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { breakpoints } from '.';

const HomeSwipers = ({ swiperContent, title }) => {
  const [showTitle, setShowTitle] = useState(null);
  const textVariants = {
    initial: {
      opacity: 0.2,
      x: -10,
    },
    animate: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.2,
        ease: 'easeIn',
      },
    },
  };
  const constVar = 12;
  let letVar = 12;
  letVar = 13;
  return (
    <div className="w-[90%] m-auto py-[20px] flex flex-col gap-[20px]">
      <div className="flex justify-between items-center w-[100%] m-auto">
        <h1 className="text-[20px] font-semibold">{title}</h1>
        <p className="text-red-500 text-[14px] text-underline">See All</p>
      </div>
      <CustomSwiper
        showButton={false}
        paginated
        breakpoints={breakpoints}
        swiperSlideContent={swiperContent.map((item, index) => (
          <SwiperSlide style={{ minHeight: '400px' }}>
            <div className="overflow-hidden rounded-md shadow-1 h-[350px] object-cover">
              <div
                className="w-full h-full relative"
                onMouseOver={() => setShowTitle(index)}
                onMouseLeave={() => setShowTitle(null)}
              >
                <img
                  src={item.img}
                  alt={`swiper-img-${item.img}`}
                  className="h-full w-full object-cover"
                />
                {showTitle === index && (
                  <motion.p
                    variants={textVariants}
                    initial="initial"
                    animate="animate"
                    className="absolute bottom-[20px] left-[10px] text-white text-[18px] font-medium"
                  >
                    {item.title}
                  </motion.p>
                )}
              </div>
            </div>
          </SwiperSlide>
        ))}
      />
    </div>
  );
};

export default HomeSwipers;
