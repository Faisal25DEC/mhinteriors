import Logo from 'assets/Icons/Home/Navbar/Logo';
import React from 'react';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import { footerIcons } from '.';

const Footer = () => (
  <footer className="flex flex-col gap-[20px]  justify-center pt-[20px]">
    <div className="flex flex-col items-center gap-[18px]">
      <Logo />
      <div className="flex items-center gap-[14px]">
        {footerIcons.map((item) => (
          <div className="flex items-center justify-center p-[10px] rounded-full bg-red-500">
            {item.icon}
          </div>
        ))}
      </div>
    </div>
    <div className="w-full bg-neutral-200 py-[20px] px-[20px]">
      <Tabs>
        <TabList className="flex">
          <Tab>Title 1</Tab>
          <Tab>Title 2</Tab>
        </TabList>

        <TabPanel>
          <h2>Any content 1</h2>
        </TabPanel>
        <TabPanel>
          <h2>Any content 2</h2>
        </TabPanel>
      </Tabs>
    </div>
  </footer>
);

export default Footer;
