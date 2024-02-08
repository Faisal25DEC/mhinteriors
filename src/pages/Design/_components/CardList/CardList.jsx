import React from 'react';
import { cardListItems } from '.';

const CardList = () => (
  <div className="grid grid-cols-1  md:grid-cols-3 lg:grid-cols-4 w-[90%] m-auto place-items-center py-[20px] gap-[20px]">
    {cardListItems.map((item) => (
      <div className="w-[300px] h-[300px] shadow-1 relative">
        <img
          src={item.img}
          alt="project"
          className="w-full h-full object-cover"
        />
        <div className="bg-bgSecondary absolute right-[5%] bottom-[5%] py-[10px] px-[8px] text-white ">
          2 BHK
        </div>
      </div>
    ))}
  </div>
);

export default CardList;
