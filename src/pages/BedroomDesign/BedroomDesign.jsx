import DesignPage from 'components/DesignPage/DesignPage';
import React from 'react';
import BannerImage from 'assets/Images/BedroomDesign/banner.webp';
import { cardList } from '.';

const BedroomDesign = () => (
  <div>
    <DesignPage
      heading="Bedroom Designs"
      BannerImage={BannerImage}
      cardList={cardList}
    />
  </div>
);

export default BedroomDesign;
