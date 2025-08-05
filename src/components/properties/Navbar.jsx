import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faAngleDown,
  faBars,
  faTimes,
  faTh,
  faHome,
  faBuilding,
} from '@fortawesome/free-solid-svg-icons';

const menuItems = [
  { name: 'Home', link: '/' },
  { name: 'Our Story', link: '/ourstory' },
  {
    name: 'Properties',
    dropdown: [
      {
        name: 'Purchase',
        subItems: [
          { name: 'All Listings For Sale', link: '/proprieties', icon: faTh },
        ],
      },
      {
        name: 'Lease',
        subItems: [
          { name: 'All Listings To Lease', link: '/proprieties', icon: faTh },
        ],
      },
      {
        name: 'Market',
        subItems: [
          { name: 'Residential', link: '/proprieties', icon: faHome },
          { name: 'Commercial', link: '/proprieties', icon: faBuilding },
        ],
      },
    ],
  },
  {
    name: 'In the Media',
    dropdown: [
      { name: 'Press Articles', link: '#' },
      { name: 'Our Podcast', link: '#' },
    ],
  },
  {
    name: 'Services',
    dropdown: [
      {
        name: 'Other Services',
        subItems: [
          { name: 'Property Management', link: '#' },
          { name: 'See All', link: '#' },
        ],
      },
    ],
  },
  { name: 'Contact', link: '#' },
];

const NavBar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [openSubDropdown, setOpenSubDropdown] = useState(null);

  const handleDropdownClick = (name) => {
    setOpenDropdown((prev) => (prev === name ? null : name));
    setOpenSubDropdown(null);
  };

  const handleSubDropdownClick = (name) => {
    setOpenSubDropdown((prev) => (prev === name ? null : name));
  };

  return (
    <>
      <nav className="flex justify-between items-center px-6 py-4 text-2xl text-[#281506] font-medium w-full z-50 bg-transparent">
        {/* Logo */}
        <div className="flex items-center">
          <Link to="/">
            {/* Remplace '/logo.png' par le chemin correct de ton logo */}
            <img src="/logo.png" alt="Logo" className="h-10 w-auto" />
          </Link>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-10 items-center">
          {menuItems.map((item) =>
            item.dropdown ? (
              <div key={item.name} className="relative">
                <button
                  onClick={() => handleDropdownClick(item.name)}
                  className="flex items-center gap-1 hover:[color:#9F7D61]"
                >
                  {item.name}
                  <FontAwesomeIcon
                    icon={faAngleDown}
                    className={`transition-transform duration-200 ${
                      openDropdown === item.name ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {openDropdown === item.name && (
                  <div className="absolute top-full left-0 mt-2 bg-white shadow-lg rounded-md py-2 z-50 min-w-[220px]">
                    {item.dropdown.map((subItem) => (
                      <div key={subItem.name} className="relative">
                        <button
                          onClick={() => handleSubDropdownClick(subItem.name)}
                          className="w-full text-left px-4 py-2 text-sm text-[#281506] hover:bg-gray-100 flex items-center justify-between"
                        >
                          {subItem.name}
                          {subItem.subItems && (
                            <FontAwesomeIcon icon={faAngleDown} />
                          )}
                        </button>

                        {openSubDropdown === subItem.name && subItem.subItems && (
                          <div className="mt-1 bg-white shadow-lg rounded-md py-2 min-w-[220px] z-50">
                            {subItem.subItems.map((linkItem) => (
                              <Link
                                key={linkItem.name}
                                to={linkItem.link}
                                className="flex items-center gap-2 px-4 py-2 text-sm text-[#281506] hover:bg-gray-100"
                              >
                                {linkItem.icon && (
                                  <FontAwesomeIcon icon={linkItem.icon} />
                                )}
                                {linkItem.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link key={item.name} to={item.link} className="hover:[color:#9F7D61]">
                {item.name}
              </Link>
            )
          )}
        </div>

        {/* Mobile menu icon */}
        <button className="md:hidden text-3xl" onClick={() => setMobileOpen(true)}>
          <FontAwesomeIcon icon={faBars} />
        </button>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg z-50 transform transition-transform duration-300 ${
          mobileOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex justify-end p-4">
          <button onClick={() => setMobileOpen(false)} className="text-2xl">
            <FontAwesomeIcon icon={faTimes} />
          </button>
        </div>
        <div className="flex flex-col gap-4 px-6">
          {menuItems.map((item) =>
            item.dropdown ? (
              <details key={item.name}>
                <summary className="cursor-pointer flex justify-between items-center hover:[color:#9F7D61]">
                  {item.name}
                  <FontAwesomeIcon icon={faAngleDown} />
                </summary>
                <div className="ml-4 mt-2 flex flex-col gap-1">
                  {item.dropdown.map((subItem) => (
                    <details key={subItem.name}>
                      <summary className="cursor-pointer flex justify-between items-center text-sm hover:[color:#9F7D61]">
                        {subItem.name}
                        {subItem.subItems && <FontAwesomeIcon icon={faAngleDown} />}
                      </summary>
                      {subItem.subItems && (
                        <div className="ml-4 mt-1 flex flex-col gap-1">
                          {subItem.subItems.map((linkItem) => (
                            <Link
                              key={linkItem.name}
                              to={linkItem.link}
                              className="flex items-center gap-2 text-[#281506] text-sm hover:[color:#9F7D61]"
                            >
                              {linkItem.icon && (
                                <FontAwesomeIcon icon={linkItem.icon} />
                              )}
                              {linkItem.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </details>
                  ))}
                </div>
              </details>
            ) : (
              <Link
                key={item.name}
                to={item.link}
                className="text-[#281506] text-lg hover:[color:#9F7D61]"
              >
                {item.name}
              </Link>
            )
          )}
        </div>
      </div>
    </>
  );
};

export default NavBar;
