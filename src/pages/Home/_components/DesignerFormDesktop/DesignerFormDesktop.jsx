import Input from 'components/Input/Input';
import React from 'react';

const DesignerFormDesktop = () => {
  const c = 12;
  return (
    <section className="hidden md:block mt-[20px] mb-[20px] bg-white p-[25px] rounded-md">
      <h1 className="pl-[20px] text-[25px] py-[10px] font-semibold text-neutral-700">
        Consult a Designer
      </h1>
      <form className="flex flex-col gap-[12px]">
        <div className="flex flex-col gap-[32px]  w-[90%] m-auto">
          <Input placeholder="Write your name" size="lg" />
          <Input placeholder="Write your email" type="email" size="lg" />
          <Input
            placeholder="Write your phone number"
            type="number"
            size="lg"
          />
          <Input
            placeholder="Write your adress pincode"
            type="number"
            size="lg"
          />
          <button
            type="submit"
            className="flex justify-center gap-[10px] bottom-[20px] rounded-[10px] shadow-1 py-2 px-4 mt-[12px] bg-bgPrimary text-white"
          >
            <p>Start Your Free Trial </p>
            <button className="bg-[#ffdf11] button-new text-neutral-900 text-[12px] px-2 h-[fit-content]">
              New
            </button>
          </button>
        </div>
      </form>
    </section>
  );
};

export default DesignerFormDesktop;
