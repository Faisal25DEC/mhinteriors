import {
  Navigation,
  Pagination,
  Scrollbar,
  A11y,
  EffectFade,
} from 'swiper/modules';
import { Swiper } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/bundle';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

const CustomSwiper = ({ swiperSlideContent }) => (
  <div className="inventory-wrapper" pt="100px" pb="50px">
    <div
      id=""
      w={{ base: '97.5%', sm: '75%', md: '87.5%' }}
      m="auto"
      className="main-wrap"
      pt="50px"
    >
      <Swiper
        id="testimonials"
        style={{
          '--swiper-pagination-color': '#ef4444',
          '--swiper-pagination-bullet-inactive-color': '#ef4444',
          '--swiper-pagination-bullet-inactive-opacity': '1',
          '--swiper-pagination-bullet-width': '9px',
          '--swiper-pagination-bullet-size': '8px',
          '--swiper-pagination-bullet-horizontal-gap': '2px',
        }}
        modules={[Navigation, Pagination, Scrollbar, A11y, EffectFade]}
        autoplay={{
          delay: 5000,
          disableOnInteraction: true,
        }}
        pagination={{ clickable: true }}
        spaceBetween={50}
        breakpoints={{
          0: {
            slidesPerView: 1.2,
            slidesPerGroup: 1,
            delay: 1000,
            spaceBetween: 10,
          },

          768: {
            slidesPerView: 2,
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
            slidesPerView: 4,
            slidesPerGroup: 1,
            delay: 1000,
            spaceBetween: 20,
          },
        }}
      >
        {swiperSlideContent}
      </Swiper>
    </div>
  </div>
);

export default CustomSwiper;
