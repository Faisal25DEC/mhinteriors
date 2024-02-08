import Logo from 'assets/Icons/Home/Navbar/Logo';
import React, { useState } from 'react';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import CustomSwiper from 'components/Swiper/Swiper';
import { SwiperSlide } from 'swiper/react';
import { Link } from 'react-router-dom';
import {
  footerIcons,
  footerTabs1,
  footerTabs2,
  footerTabsItems1,
  footerTabsItems2,
} from '.';

const Footer = () => {
  const [tabIndex, setTabIndex] = useState(0);
  const [tabIndex2, setTabIndex2] = useState(0);

  return (
    <footer className="flex flex-col gap-[20px]  justify-center pt-[20px] text-white">
      <div className="flex flex-col items-center gap-[18px]">
        <Logo />
        <div className="flex items-center gap-[14px]">
          {footerIcons.map((item) => (
            <div className="flex items-center justify-center p-[10px] rounded-full bg-bgPrimary">
              {item.icon}
            </div>
          ))}
        </div>
      </div>
      <div className="bg-bgSecondary py-[15px] pb-[50px]">
        <p className="w-[90%] m-auto">
          {' '}
          loEst elit labore quis veniam et ipsum in. Sint dolor laboris aliquip
          deserunt duis ex. Dolor nostrud elit incididunt excepteur aute nostrud
          eu dolor velit. Elit mollit aliqua occaecat aute veniam ex laborum
          aliquip anim sit fugiat adipisicing est reprehenderit.{' '}
        </p>
        <div className="w-full bg-bgSecondary py-[20px] px-[20px]">
          <Tabs
            selectedIndex={tabIndex}
            onSelect={(index) => setTabIndex(index)}
          >
            <TabList className="flex gap-[20px]  bg-bgSecondary w-[max-content]">
              {footerTabs1.map((item, idx) => (
                <Tab
                  className={`${
                    tabIndex === idx
                      ? 'border-b-[1px] border-neutral-800'
                      : 'border-none'
                  } outline-none font-semibold text-[14px]`}
                >
                  {item.title}
                </Tab>
              ))}
            </TabList>
            <div className="py-[15px]">
              {footerTabsItems1.map((item) => (
                <TabPanel className="flex flex-wrap gap-[10px] ">
                  {item.map((link) => (
                    <Link to={link.path}>
                      <p className="flex items-center gap-[8px] text-white ">
                        <span className="text-[12px] pt-[5px] font-medium">
                          {link.title}
                        </span>{' '}
                        <span> |</span>
                      </p>
                    </Link>
                  ))}
                </TabPanel>
              ))}
            </div>
          </Tabs>
        </div>
        <div className="w-full bg-bgSecondary py-[20px] px-[20px]">
          <Tabs
            selectedIndex={tabIndex2}
            onSelect={(index) => setTabIndex2(index)}
          >
            <div className="hide-scrollbar w-full overflow-x-scroll">
              <TabList className="flex gap-[20px] w-[max-content]">
                {footerTabs2.map((item, idx) => (
                  <Tab
                    className={`${
                      tabIndex2 === idx
                        ? 'border-b-[1px] border-neutral-800'
                        : 'border-none'
                    } outline-none font-semibold text-[14px]`}
                  >
                    {item.title}
                  </Tab>
                ))}
              </TabList>
            </div>

            <div className="py-[15px]">
              {footerTabsItems2.map((item) => (
                <TabPanel className="flex flex-wrap gap-[10px] ">
                  {item.map((link) => (
                    <Link to={link.path}>
                      <p className="flex items-center gap-[8px] text-white ">
                        <span className="text-[12px] pt-[5px] font-medium">
                          {link.title}
                        </span>{' '}
                        <span> |</span>
                      </p>
                    </Link>
                  ))}
                </TabPanel>
              ))}
            </div>
          </Tabs>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
