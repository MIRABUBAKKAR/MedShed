import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <div className="md:mx-10">
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm">
        {/* Left Section */}
        <div>
          <div className="flex items-center">
            <img
              onClick={() => {
                navigate("/");
              }}
              className="w-18 h-12 cursor-pointer"
              src={assets.logo}
              alt=""
            />
            <p className="text-3xl text-[#000b6d] font-semibold font-display">
              MedSched
            </p>
          </div>
          <p className="w-full md:w-2/3 text-sm text-gray-600 leading-6">
           MedSched is typically a name used for a medical scheduling system — a platform that helps clinics, hospitals, and medical professionals efficiently manage patient appointments, staff schedules, and clinic availability.
          </p>
        </div>
        {/* Center Section */}
        <div className="">
          <p className="font-medium text-xl mb-5 ">COMPANY</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li>Home</li>
            <li>About us</li>
            <li>Contact us</li>
            <li>Privacy policy</li>
          </ul>
        </div>
        {/* Right Section */}
        <div className="">
          <p className="font-medium text-xl mb-5 ">GET IN TOUCH</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li>+1-212-456-7890</li>
            <li>rohit@medsched.com</li>
          </ul>
        </div>
      </div>
      <div>
        <hr />
        <p className="py-5 text-sm text-center">
          Copyright © 2025 Rohit Mukhia - All Right Reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
