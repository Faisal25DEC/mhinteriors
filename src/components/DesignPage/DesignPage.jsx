import React from 'react';

import CustomAccordion from 'components/Accordion/Accordion';

const DesignPage = ({ cardList, heading, BannerImage }) => (
  <>
    <div className="mt-[65px]">
      <div className="relative w-full ">
        <img
          className="w-full max-h-[200px] object-cover"
          src={BannerImage}
          alt="banner"
        />
        <div className="absolute bottom-[25px] left-[25px] text-white text-[25px] font-bold">
          <h1>{heading}</h1>
        </div>
      </div>
    </div>
    <div className="flex flex-col gap-[20px] pt-[30px]">
      <h1 className="font-semibold text-[24px] text-center">Our Projects</h1>
      <div className="w-[95%] md:w-[80%] m-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-[30px] pt-[20px]">
        {cardList.map((item) =>
          item.type === 'cardImage' ? (
            <div className="h-[330px] flex overflow-hidden flex-col w-full gap-[10px] bg-white rounded-[20px] shadow-1">
              <div className="w-full h-[250px]">
                <img
                  src={item.img}
                  className="w-full h-full object-cover"
                  alt={`card-img-${item.img}`}
                />
              </div>
              <div className="p-[15px] flex items-center justify-between">
                <h3 className="text-[18px] font-medium">{item.title}</h3>
                <button className="rounded-[10px] text-primaryC border-[1px] border-primaryC py-[5px] px-[10px]">
                  Get Quote
                </button>
              </div>
            </div>
          ) : (
            <div className="flex h-[300px] py-[20px] justify-center gap-[20px]  flex-col items-center px-[20px]">
              <h3 className="font-semibold text-[20px]">TIP : {item.tip}</h3>
              <p className="leading-[130%] text-center">
                Enim laboris esse do cillum officia ea excepteur pariatur
                consectetur. Mollit mollit duis non consectetur commodo eu amet
                adipisicing culpa esse deserunt sint. Incididunt laborum Lorem
                in laboris non do id pariatur voluptate in fugiat id consectetur
                adipisicing.
              </p>
              <button className="text-white mt-[20px] bg-primaryC py-[10px] px-[20px] rounded-[20px]">
                Get Insights Now
              </button>
            </div>
          )
        )}
      </div>
    </div>
    <div className="py-[36px] flex flex-col gap-[40px]">
      <h1 className="text-[24px] text-center text-neutral-800 font-semibold">
        Frequently Asked Questions
      </h1>
      <div className="w-[70%] m-auto">
        {Array.from({ length: 6 }, (_, index) => (
          <CustomAccordion idx={index} />
        ))}
      </div>
    </div>
  </>
);

export default DesignPage;
