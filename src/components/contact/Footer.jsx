import { FaLinkedinIn, FaYoutube, FaTiktok, FaInstagram } from "react-icons/fa";
import logo from "../../assets/bgs.png";

const Footer = () => {
  return (
    <div className="pt-10 bg-[#E4DFDC] ">
      <div className=" flex  flex-col justify-between max-w-full items-center gap-8 bg-[#A68E74] text-white px-8 md:px-10 py-5">
        <div className="mb-5 w-1/3">
          <img src={logo} alt="logo" className="w-[900px] h-auto" />
        </div>
        <div className="flex w-full gap-8 text-left">
          {/* Menu */}
          <div className="flex flex-col flex-1">
            <h3 className="font-mulish cutom-taille-7  mb-4">Menu</h3>
            <ul className="space-y-2 font-mulish cutom-taille-1">
              <li>HOME</li>
              <li>OUR STORY</li>
              <li>PRESS ARTICLES</li>
              <li>OUR PODCAST</li>
              <li>OTHER SERVICES</li>
              <li>CONTACT</li>
            </ul>
          </div>
          {/* Properties */}
          <div className="flex flex-col flex-1">
            <h3 className="font-mulish cutom-taille-7  mb-4">Properties</h3>
            <ul className="space-y-2 font-mulish cutom-taille-1">
              <li>SALE</li>
              <li>LEASE</li>
              <li>RESIDENTIAL</li>
              <li>COMMERCIAL</li>
            </ul>
          </div>
          {/* Contact */}
          <div className="flex flex-col flex-1">
            <h3 className="font-mulish cutom-taille-7  mb-4">Contact</h3>
            <div className="font-mulish cutom-taille-1">
              <p>DUBAI, UAE</p>
              <p className="mb-4">+971 58 589 9295</p>
            </div>
            <div className="flex gap-3">
              <FaLinkedinIn className="bg-[#9E856D] p-1 rounded w-6 h-6" />
              <FaYoutube className="bg-[#9E856D] p-1 rounded w-6 h-6" />
              <FaTiktok className="bg-[#9E856D] p-1 rounded w-6 h-6" />
              <FaInstagram className="bg-[#9E856D] p-1 rounded w-6 h-6" />
            </div>
          </div>
        </div>
        {/* Divider & Bottom Info */}
        <div className="flex flex-row mt-12 border-t p-6 w-full border-white justify-center items-center text-sm gap-6 text-center">
          <p className="font-mulish cutom-taille-6">
            Copyright &copy; 2023 Brown & Ferguson
          </p>
          <div className="font-mulish cutom-taille-3 flex gap-4">
            <a href="#">PRIVACY POLICY</a>
            <a href="#">COOKIE POLICY</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
