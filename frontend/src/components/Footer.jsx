import React from "react";

const Footer = () => {
  return (
    <div className=" fixed bottom-0 left-0  py-4 text-center border border-red-400 w-screen">
      <p>
        Copyright © {new Date().getFullYear()} - All right reserved by ACME
        Industries Ltd
      </p>
    </div>
  );
};

export default Footer;
