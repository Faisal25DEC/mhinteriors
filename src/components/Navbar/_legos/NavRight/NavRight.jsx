import React from 'react';
import { Link } from 'react-router-dom';
import { navRightLinks } from '.';

const NavRight = () => (
  <div className=" items-center gap-[15px] hidden md:flex">
    {navRightLinks.map((item) => (
      <Link
        to={item.link}
        className="hover:text-primaryC text-[14px] duration-300 transition ease-in"
      >
        <p>{item.title}</p>
      </Link>
    ))}
  </div>
);

export default NavRight;
