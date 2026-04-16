import React from "react";
import { IoBookOutline } from "react-icons/io5";

const Navbar = () => {
  const nav = [
    { title: "Home", url: "/" },
    { title: "Create Note", url: "/create-note" },
  ];
  return (
    <div className="py-4 flex justify-between rounded-2xl shadow-2xl  px-8 bg-gray-100 ">
      <div className="flex gap-10 items-center text-3xl text-blue-600 font-bold">
        <IoBookOutline />
        <p>Note Keeper</p>
      </div>
      <div className=" flex gap-5">
        {nav.map((e, index) => (
          <a href={e.url} key={index}>
            {e.title}
          </a>
        ))}
      </div>
    </div>
  );
};

export default Navbar;
