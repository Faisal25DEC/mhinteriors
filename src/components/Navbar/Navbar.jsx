import React, { useState } from 'react';
import { Icon } from '@iconify/react';
import Logo from 'assets/Icons/Home/Navbar/Logo';
import { motion } from 'framer-motion';
import { sidebarLinks1 } from '.';

const Navbar = () => {
  const [showSidebar, setShowSidebar] = useState(false);
  console.log(showSidebar);

  const sidebarVariants = {
    show: {
      x: 0,
      opacity: 1,

      transition: {
        duration: 0.2,
        ease: 'easeIn',
      },
    },
    hide: {
      x: '-100%',
      opacity: 0,

      transition: {
        duration: 0.2,
        ease: 'easeIn',
      },
    },
  };

  return (
    <div className="bg-white z-[9999999] shadow-1 w-full fixed top-0 left-0 h-[68px] flex items-center px-2">
      <nav className="flex justify-between items-center w-[95%] m-auto">
        <div className="flex items-center gap-[8px]">
          <button onClick={() => setShowSidebar(true)}>
            <Icon icon="ci:hamburger-md" className="w-8 h-6" />
          </button>{' '}
          <Logo />
        </div>
        <motion.div
          variants={sidebarVariants}
          animate={showSidebar ? 'show' : 'hide'}
          className=" flex flex-col overflow-x-hidden fixed h-[100vh] overflow-scroll   w-[60%] top-0 left-0 z-[9999999] bg-neutral-100"
        >
          <div className="flex items-center gap-[5px] ml-[20px] mt-[20px]">
            <div className="" onClick={() => setShowSidebar(false)}>
              <Icon
                icon="flowbite:arrow-left-outline"
                size={45}
                className="h-[35px] w-[25px]"
              />
            </div>
            <h1 className="font-bold text-[28px]">LOGO</h1>
          </div>
          <div className="pl-[30px] py-[20px] flex flex-col mt-[10px] gap-[20px] text-neutral-800 font-medium">
            {sidebarLinks1.map((item) => (
              <p>{item.title}</p>
            ))}
          </div>
          <div className="pl-[30px] bg-neutral-300 py-[20px] flex flex-col mt-[10px] gap-[20px] text-neutral-800 font-medium">
            {sidebarLinks1.map((item) => (
              <p>{item.title}</p>
            ))}
          </div>
        </motion.div>
        {showSidebar && (
          <div
            onClick={() => setShowSidebar(false)}
            className="h-[100vh] w-[100vw] z-[999999] bg-neutral-600 opacity-10 fixed top-0 left-0"
          />
        )}
      </nav>
    </div>
  );
};

export default Navbar;
