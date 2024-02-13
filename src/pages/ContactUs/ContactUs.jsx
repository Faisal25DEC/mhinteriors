import Support1 from 'assets/Icons/ContactUs/Support1';
import Support2 from 'assets/Icons/ContactUs/Support2';
import Support3 from 'assets/Icons/ContactUs/Support3';
import Support4 from 'assets/Icons/ContactUs/Support4';
import DesignerForm from 'pages/Home/_components/DesignerForm/DesignerForm';
import DesignerFormDesktop from 'pages/Home/_components/DesignerFormDesktop/DesignerFormDesktop';
import React from 'react';

const ContactUs = () => (
  <div className="mt-[70px] flex flex-col gap-[20px] pt-[50px]">
    {/* <h1 className="text-center text-[52px] font-semibold py-[20px]">
      Contact Us
    </h1> */}
    <div className="w-[90%] m-auto rounded-[25px] overflow-hidden shadow-2">
      <div style={{ width: '100%' }}>
        <div style={{ width: '100%' }}>
          <iframe
            className="gmap_iframe"
            width="100%"
            height="500"
            frameBorder="0"
            scrolling="no"
            marginHeight="0"
            marginWidth="0"
            mapType="sattelite"
            src="https://www.google.com/maps/embed/v1/search?q=delhi&key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8"
          />
        </div>
      </div>
    </div>
    <div className="flex flex-col md:flex-row gap-[180px] bg-[#f7f7f9] items-start w-full md:w-[90%] m-auto py-[100px] px-[20px] md:mt-[100px]">
      <div className="md:w-[50%] min-h-[max-content]  relative">
        <img
          className="ctaForm_top__3QpDU"
          src="https://super.homelane.com/designGallery/Group+18118-1657398520167efde70a1bbca_stage.svg"
          width="100%"
          height="100%"
          alt="topsvgs"
        />
        <img
          src="https://super.homelane.com/designGallery/Group+(1)-1657398520167b03a5f6716be_stage.svg"
          className="absolute left-[50%] translate-x-[-50%] top-[42.5%] max-h-[500px]"
          alt=""
        />
        <img
          className="absolute left-[50%] translate-x-[-50%] top-[42.5%] max-h-[500px]"
          src="https://super.homelane.com/designGallery/text-1657398520167c31075b86af0_stage.svg"
          width="100%"
          height="100%"
          alt=""
        />
      </div>
      <div className="md:w-[30%] w-full mt-[55%] md:mt-[0] shadow-2 bg-white">
        <DesignerFormDesktop />
        <div className="w-[100%]">
          <DesignerForm w="100%" />
        </div>
      </div>
    </div>
    <div className="flex w-[90%] py-[24px] m-auto flex-col gap-[10px]">
      <h1 className="text-[28px] font-medium">Customer Support</h1>
      <div className="border-[1px]  py-[30px] px-[48px] border-neutral-300 rounded-[24px] flex flex-col md:flex-row gap-[40px] md:gap-[20px]">
        <div className="md:w-[25%] flex items-center flex-col md:border-r-[1px] border-neutral-300 px-[10px] gap-[15px]">
          <Support1 />
          <p className="text-center font-semibold text-[20px] leading-[120%] text-neutral-500">
            Have a problem with a project?
          </p>
          <button className="py-[5px] bg-primaryC px-[15px] rounded-[8px] text-white text-[16px] font-medium">
            Call Support
          </button>
        </div>
        <div className="md:w-[25%] flex items-center flex-col md:border-r-[1px] border-neutral-300 px-[10px] gap-[15px]">
          <Support2 />
          <p className="text-center font-semibold text-[20px] leading-[120%] text-neutral-500">
            Check frequently asked questions
          </p>
          <button className="py-[5px] bg-primaryC px-[15px] rounded-[8px] text-white text-[16px] font-medium">
            Check FAQ
          </button>
        </div>
        <div className="md:w-[25%] flex items-center flex-col md:border-r-[1px] border-neutral-300 px-[10px] gap-[10px]">
          <Support3 />
          <div className="text-center flex flex-col gap-[8px]   text-neutral-500">
            <h2 className="font-semibold text-[18px] text-center">Email us</h2>
            <p>For service requests or complaints</p>
            <p>
              write to <span className="text-primaryC">care@homelane.com</span>
            </p>
          </div>
        </div>
        <div className="md:w-[25%] flex items-center flex-col border-neutral-300 px-[10px] gap-[10px]">
          <Support4 />
          <div className="text-center flex flex-col gap-[8px]   text-neutral-500">
            <h2 className="font-semibold text-[18px] text-center">Call us</h2>
            <p>For service requests or complaints</p>
            <p>
              write to <span className="text-primaryC">care@homelane.com</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default ContactUs;
