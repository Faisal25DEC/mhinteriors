import React from 'react';

const Dropdown = ({ options, showOptions, defaultOption }) => (
  <div className="flex items-center justify-between py-[10px] px-[12px] rounded-[20px] shadow-1 bg-white">
    <p>{defaultOption || 'Choose'}</p>
    <div className="absolute top-[100%] left-0 bg-white flex flex-col gap-[5px] text-neutral-800">
      {options.map((item) => (
        <p>{item.title}</p>
      ))}
    </div>
  </div>
);

export default Dropdown;
