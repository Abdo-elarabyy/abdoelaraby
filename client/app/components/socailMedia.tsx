import React from 'react';
import { IoCallSharp } from 'react-icons/io5';
import { FaFacebookF } from 'react-icons/fa';
import { FaLinkedinIn } from 'react-icons/fa';
import { FaInstagram } from 'react-icons/fa6';
import { FaWhatsapp } from 'react-icons/fa';

const SocialMedia = () => {
  return (
    <div className="w-28 px-2 hidden md:block z-50">
      <div className="fixed h-screen flex justify-center items-center flex-col gap-4 text-4xl ">
        <IoCallSharp className="border border-white/50 rounded-full p-1 hover:p-2 duration-300 cursor-pointer " />
        <FaFacebookF className="border border-white/50 rounded-full p-1 hover:p-2 duration-300 cursor-pointer " />
        <FaLinkedinIn className="border border-white/50 rounded-full p-1 hover:p-2 duration-300 cursor-pointer " />
        <FaInstagram className="border border-white/50 rounded-full p-1 hover:p-2 duration-300 cursor-pointer " />
        <FaWhatsapp className="border border-white/50 rounded-full p-1 hover:p-2 duration-300 cursor-pointer " />
      </div>
    </div>
  );
};

export default SocialMedia;
