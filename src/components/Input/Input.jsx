import React from 'react';

const Input = ({ onChange, width = '100%', type, placeholder }) => (
  <input
    type={type || 'text'}
    style={{ width }}
    className="block h-[35px] pb-[5px] p-[10px] text-[12px] rounded-[10px] border-[1px] outline-none border-b-[lightgrey]"
    onChange={onChange}
    placeholder={placeholder}
  />
);

export default Input;
