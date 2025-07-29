import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleDown,
  faBars,
  faTimes,
} from "@fortawesome/free-solid-svg-icons";
import logo1 from "../../assets/logo.PNG";

const menuItems = [
  { name: "HOME", link: "#" },
  { name: "OUR STORY", link: "#" },
  {
    name: "PROPERTIES",
    dropdown: [
      { name: "Commercial", link: "#" },
      { name: "Residential", link: "#" },
    ],
  },
  {
    name: "IN THE MEDIA",
    dropdown: [
      { name: "Press Releases", link: "#" },
      { name: "Blog", link: "#" },
    ],
  },
  {
    name: "SERVICES",
    dropdown: [
      { name: "Other Services" },
      { name: "Property Management", link: "#" },
      { name: "See All", link: "#" },
    ],
  },
  { name: "CONTACT", link: "#" },
];

const NavBar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <nav className="flex  px-6 py-2 w-full  bg-[#E4DFDC]">
        {/* Desktop Menu */}
        <div className="">
          <img src={logo1} alt="logo" className="w-60 " />
        </div>
        <div className="flex justify-end items-center font-mulish cutom-taille-3 w-full h-full py-4  bg-[#E4DFDC]">
          <div className="hidden md:flex gap-5">
            {menuItems.map((item) =>
              item.dropdown ? (
                <div
                  key={item.name}
                  className="relative group hover:[color:#9F7D61]"
                >
                  <button className="flex items-center gap-1">
                    {item.name}
                    <FontAwesomeIcon
                      icon={faAngleDown}
                      className="transform transition-transform duration-200 group-hover:rotate-180"
                    />
                  </button>
                  <div className="absolute left-1/2 -translate-x-1/2 mt-2 hidden group-hover:flex flex-col bg-white shadow-lg rounded-md py-2 min-w-[150px] z-50">
                    {item.dropdown.map((subItem) => (
                      <a
                        key={subItem.name}
                        href={subItem.link}
                        className="px-4 py-2 font-mulish cutom-taille-3 hover:bg-gray-100"
                      >
                        {subItem.name}
                      </a>
                    ))}
                  </div>
                </div>
              ) : (
                <a
                  key={item.name}
                  href={item.link}
                  className="hover:[color:#9F7D61]"
                >
                  {item.name}
                </a>
              )
            )}
          </div>
          {/* Mobile Icon */}
          <button
            className="md:hidden text-3xl absolute right-6"
            onClick={() => setMobileOpen(true)}
          >
            <FontAwesomeIcon icon={faBars} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg z-50 transform transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-end p-4">
          <button onClick={() => setMobileOpen(false)} className="text-2xl">
            <FontAwesomeIcon icon={faTimes} />
          </button>
        </div>
        <div className="flex flex-col gap-4 px-6 ">
          {menuItems.map((item) =>
            item.dropdown ? (
              <details key={item.name} className="group">
                <summary className="cursor-pointer flex justify-between items-center hover:[color:#9F7D61]">
                  {item.name}
                  <FontAwesomeIcon icon={faAngleDown} />
                </summary>
                <div className="ml-4 mt-2 flex flex-col gap-1">
                  {item.dropdown.map((subItem) => (
                    <a
                      key={subItem.name}
                      href={subItem.link}
                      className="font-mulish cutom-taille-3 text-base hover:[color:#9F7D61]"
                    >
                      {subItem.name}
                    </a>
                  ))}
                </div>
              </details>
            ) : (
              <a
                key={item.name}
                href={item.link}
                className="text-[#281506] text-lg hover:[color:#9F7D61]"
              >
                {item.name}
              </a>
            )
          )}
        </div>
      </div>
    </>
  );
};

export default NavBar;
