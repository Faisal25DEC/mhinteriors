import React from 'react';
import CustomSwiper from 'components/Swiper/Swiper';
import { SwiperSlide } from 'swiper/react';
import { dsSteps } from '.';

const DesignSession = () => (
  <div className="flex flex-col gap-[10px]">
    <div>
      <h1 className="text-center text-[22px] md:text-[32px] py-[10px] md:py-[20px] font-semibold">
        What are Design Sessions
      </h1>
    </div>
    <div className="w-[90%] hidden md:flex flex-col items-center lg:flex-row m-auto  justify-between lg:items-end">
      {dsSteps.map(({ desc, Icon }, idx) => (
        <div className="flex flex-col items-center gap-[24px]">
          <Icon />
          <p className="text-neutral-400 px-[30px] text-center">
            Step {idx + 1} : {desc}
          </p>
        </div>
      ))}
    </div>
    <div className="block md:hidden">
      <CustomSwiper
        paginated
        swiperSlideContent={dsSteps.map(({ desc, Icon }, idx) => (
          <SwiperSlide className="pb-[40px]">
            <div className="flex flex-col items-center gap-[24px]">
              <Icon />
              <p className="text-neutral-400 px-[30px] text-center">
                Step {idx + 1} : {desc}
              </p>
            </div>
          </SwiperSlide>
        ))}
        breakpoints={{
          0: {
            slidesPerView: 1,
            slidesPerGroup: 1,
            delay: 1000,
            spaceBetween: 10,
          },

          1024: {
            slidesPerView: 3,
            slidesPerGroup: 1,
            delay: 1000,
            spaceBetween: 20,
          },
          1224: {
            slidesPerView: 6,
            slidesPerGroup: 1,
            delay: 1000,
            spaceBetween: 20,
          },
        }}
      />
    </div>
  </div>
);

export default DesignSession;
