import React, { useState, useEffect } from 'react';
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
  { name: 'HOME', link: '/' },
  { name: 'OUR STORY', link: '/ourstory' },
  {
    name: 'PROPERTIES',
    dropdown: [
      {
        name: 'Sale',
        subItems: [
          { name: 'All Listings For Sale', link: '/allForSale', icon: faTh },
        ],
      },
      {
        name: 'Lease',
        subItems: [
          { name: 'All Listings To Lease', link: '/allForLease', icon: faTh },
        ],
      },
      {
        name: 'Market',
        subItems: [
          { name: 'Residential', link: '/allRes', icon: faHome },
          { name: 'Commercial', link: '/allCom', icon: faBuilding },
        ],
      },
    ],
  },
  {
    name: 'IN THE MEDIA',
    dropdown: [
      { name: 'Press Articles', link: '/pressArticle' },
      { name: 'Our Podcast', link: '/ourPodcast' },
    ],
  },
  {
    name: 'SERVICES',
    dropdown: [
      {
        name: 'Other Services',
        subItems: [
          { name: 'Property Management', link: '/servicePageOne' },
          { name: 'See All', link: '/servicePageTwo' },
        ],
      },
    ],
  },
  { name: 'CONTACT', link: '/contactPage' },
];

const NavBar2 = () => {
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

  const closeMenus = () => {
    setOpenDropdown(null);
    setOpenSubDropdown(null);
    setMobileOpen(false);
  };

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : 'auto';
  }, [mobileOpen]);

  return (
    <>
      {/* Navbar fixe */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 text-xl md:text-2xl text-[#281506] font-medium w-full bg-white shadow-md py-2">
        {/* Logo */}
        <Link to="/" onClick={closeMenus}>
          <img src="/bg1.png" alt="Logo" className="h-12 md:h-16 w-auto" />
        </Link>

        {/* Menu Desktop */}
        <div className="hidden md:flex gap-8 lg:gap-12 items-center">
          {menuItems.map((item) =>
            item.dropdown ? (
              <div key={item.name} className="relative group">
                <button
                  onClick={() => handleDropdownClick(item.name)}
                  className="flex items-center gap-1 hover:text-[#9F7D61]"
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
                    {item.dropdown.map((subItem) =>
                      subItem.subItems ? (
                        <div key={subItem.name} className="relative">
                          <button
                            onClick={() => handleSubDropdownClick(subItem.name)}
                            className="w-full text-left px-4 py-2 text-sm text-[#281506] hover:bg-gray-100 flex items-center justify-between"
                          >
                            {subItem.name}
                            <FontAwesomeIcon icon={faAngleDown} />
                          </button>

                          {openSubDropdown === subItem.name && (
                            <div className="mt-1 bg-white shadow-lg rounded-md py-2 min-w-[220px] z-50">
                              {subItem.subItems.map((linkItem) => (
                                <Link
                                  key={linkItem.name}
                                  to={linkItem.link}
                                  onClick={closeMenus}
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
                      ) : (
                        <Link
                          key={subItem.name}
                          to={subItem.link}
                          onClick={closeMenus}
                          className="block px-4 py-2 text-sm text-[#281506] hover:bg-gray-100"
                        >
                          {subItem.name}
                        </Link>
                      )
                    )}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.name}
                to={item.link}
                onClick={closeMenus}
                className="hover:text-[#9F7D61]"
              >
                {item.name}
              </Link>
            )
          )}
        </div>

        {/* Bouton menu mobile */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setMobileOpen(true)}
          aria-label="Open mobile menu"
        >
          <FontAwesomeIcon icon={faBars} />
        </button>
      </nav>

      {/* Menu mobile */}
      <div
        className={`fixed top-0 right-0 h-full w-72 max-w-full bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out ${
          mobileOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-hidden={!mobileOpen}
      >
        <div className="flex justify-end p-4">
          <button
            onClick={closeMenus}
            className="text-2xl hover:text-[#9F7D61]"
            aria-label="Fermer menu mobile"
          >
            <FontAwesomeIcon icon={faTimes} />
          </button>
        </div>
        <div className="flex flex-col gap-4 px-6 pb-6 overflow-y-auto max-h-[calc(100vh-80px)]">
          {menuItems.map((item) =>
            item.dropdown ? (
              <details key={item.name} className="group">
                <summary className="cursor-pointer flex justify-between items-center hover:text-[#9F7D61] text-lg">
                  {item.name}
                  <FontAwesomeIcon icon={faAngleDown} />
                </summary>
                <div className="ml-4 mt-2 flex flex-col gap-1 text-sm">
                  {item.dropdown.map((subItem) =>
                    subItem.subItems ? (
                      <details key={subItem.name}>
                        <summary className="cursor-pointer flex justify-between items-center hover:text-[#9F7D61]">
                          {subItem.name}
                          <FontAwesomeIcon icon={faAngleDown} />
                        </summary>
                        <div className="ml-4 mt-1 flex flex-col gap-1">
                          {subItem.subItems.map((linkItem) => (
                            <Link
                              key={linkItem.name}
                              to={linkItem.link}
                              onClick={closeMenus}
                              className="flex items-center gap-2 text-[#281506] hover:text-[#9F7D61]"
                            >
                              {linkItem.icon && (
                                <FontAwesomeIcon icon={linkItem.icon} />
                              )}
                              {linkItem.name}
                            </Link>
                          ))}
                        </div>
                      </details>
                    ) : (
                      <Link
                        key={subItem.name}
                        to={subItem.link}
                        onClick={closeMenus}
                        className="text-[#281506] hover:text-[#9F7D61]"
                      >
                        {subItem.name}
                      </Link>
                    )
                  )}
                </div>
              </details>
            ) : (
              <Link
                key={item.name}
                to={item.link}
                onClick={closeMenus}
                className="text-[#281506] text-lg hover:text-[#9F7D61]"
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

export default NavBar2;
