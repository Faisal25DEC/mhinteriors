import DesignPage from 'components/DesignPage/DesignPage';
import React from 'react';
import BannerImage from 'assets/Images/BedroomDesign/banner.webp';
import { cardList } from '.';

const WardrobeDesign = () => (
  <div>
    <DesignPage
      heading="Wardrobe Designs"
      cardList={cardList}
      BannerImage={BannerImage}
    />
  </div>
);

export default WardrobeDesign;
