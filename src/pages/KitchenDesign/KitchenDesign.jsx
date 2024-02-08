import DesignPage from 'components/DesignPage/DesignPage';
import useScrollToTopOnRouteChange from 'hooks/useScrollToTop';
import React from 'react';
import BedroomBanner from 'assets/Images/BedroomDesign/banner.webp';
import { cardList } from '.';

const KitchenDesign = () => {
  useScrollToTopOnRouteChange();
  return (
    <div className="">
      <DesignPage
        BannerImage={BedroomBanner}
        cardList={cardList}
        heading="Kitchen Designs"
      />
    </div>
  );
};

export default KitchenDesign;
