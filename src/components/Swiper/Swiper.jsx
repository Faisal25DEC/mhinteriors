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

const CustomSwiper = ({ swiperSlideContent, breakpoints, paginated }) => (
  <div className="inventory-wrapper" pt="100px" pb="50px">
    <div
      id=""
      w={{ base: '97.5%', sm: '75%', md: '87.5%' }}
      m="auto"
      className="main-wrap"
      pt="50px"
    >
      <Swiper
        className="flex items-center"
        id="testimonials"
        style={{
          display: 'flex !important',
          alignItems: 'center !important',
          '--swiper-pagination-color': '#e76589',
          '--swiper-pagination-bullet-inactive-color': '#e76589',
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
        pagination={{ clickable: paginated === true }}
        breakpoints={breakpoints}
      >
        {swiperSlideContent}
      </Swiper>
    </div>
  </div>
);

export default CustomSwiper;
