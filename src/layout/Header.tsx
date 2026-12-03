import  { useState } from "react";
import { Link } from "react-router";
import { COLORS } from "../constants/constants";
import underlineIcon from "../assets/underline-icon.svg";
import zigzagIcon from "../assets/zigzag-icon.svg";
import cloudIcon from "../assets/cloud-icon.png";
import verticalLines from "../assets/vertlical-lines.svg";
import { useWindowSize } from "../hooks/useWindowScreen";
import { Menu, X } from "lucide-react";

const Header = () => {
  const { width } = useWindowSize();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div>
      {width > 890 ? (
        <div className="py-3 z-20 fixed flex justify-between items-center w-full px-3">
          <Link
            to="/"
            aria-label="ChopASAP home"
            className="container h-24 w-24 rounded-2xl bg-white p-2 shadow-lg"
          >
            <img
              src="/chopasap-logo.png"
              alt="ChopASAP"
              className="h-full w-full object-contain"
            />
          </Link>
          <div className="flex items-center justify-between relative bg-white text-black font-semibold w-1/2 text-xl px-10 py-4 rounded-full shadow-lg">
            <div className="flex flex-col group">
              <Link to="/">Home</Link>
              <div className="container font-bold absolute bottom-1 h-4 w-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <img src={underlineIcon} className="w-full h-full " />
              </div>
            </div>
            <div className="flex flex-col group">
              <Link to="/services">Services</Link>
              <div className="container font-bold absolute bottom-1 h-4 w-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <img src={zigzagIcon} className="w-full h-full " />
              </div>
              <div className="container font-bold absolute top-0 h-4 w-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <img src={zigzagIcon} className="w-full h-full " />
              </div>
            </div>
            <div className="flex flex-col relative group">
              <Link to="/#faqs" className="z-10">
                FAQs
              </Link>
              <div className="container font-bold absolute -top-4 -left-3  h-15 w-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <img src={cloudIcon} className="w-full h-full " />
              </div>
            </div>
            <div className="flex relative px-2 group">
              <Link to="/blog" className="relative z-10">
                Blog
              </Link>
              <div className="container font-bold absolute -top-2 -left-4 h-12 w-22 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <img src={verticalLines} className="w-full h-full" />
              </div>
            </div>
            <div className="flex relative px-2 group">
              <Link to="/contact" className="relative z-10">
                Contact
              </Link>
              <div className="container font-bold absolute -top-2 -left-4 h-12 w-22 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <img src={verticalLines} className="w-full h-full" />
              </div>
            </div>
          </div>
          <div className="contact-us-container">
            <a
              href="https://www.app.chopasap.com"
              className="rounded-full bg-white px-7 py-3 text-xl font-semibold shadow-lg transition-shadow hover:shadow-xl"
              style={{ color: COLORS.red }}
            >
              Order Online Now
            </a>
          </div>
        </div>
      ) : (
        <div className="relative w-full z-50">
          <div
            className="w-full fixed  justify-between items-center flex px-4 py-3"
            style={{
              backgroundColor: "transparent",
            }}
          >
            <Link
              to="/"
              aria-label="ChopASAP home"
              className="logo-container rounded-2xl bg-white p-1 shadow-lg"
              onClick={() => setIsSidebarOpen(false)}
            >
              <img
                src="/chopasap-logo.png"
                className="h-16 w-16 object-contain"
                alt="ChopASAP"
              />
            </Link>
            <button
              type="button"
              aria-label="Open menu"
              className="p-2 rounded-full"
              style={{
                backgroundColor: COLORS.brown,
              }}
              onClick={() => setIsSidebarOpen(true)}
            >
              <Menu size={32} className="text-white" />
            </button>
          </div>
          <div
            className={`side-bar fixed top-0 left-0 h-screen w-full bg-black text-white shadow-lg transform transition-transform duration-300 z-50 ${isSidebarOpen ? "translate-y-0" : "-translate-y-full"}`}
          >
            <div className="flex justify-end p-4">
              <button
                onClick={() => setIsSidebarOpen(false)}
                className="p-2 rounded-full hover:bg-gray-800 transition-colors"
              >
                <X size={32} className="text-white" />
              </button>
            </div>
            <nav className="flex flex-col items-center justify-center h-full gap-8 -mt-20">
              <div
                className="mb-8 rounded-2xl bg-white p-2 shadow-xl"
              >
                <img
                  src="/chopasap-logo.png"
                  alt="ChopASAP"
                  className="h-28 w-28 object-contain"
                />
              </div>
              <Link
                to="/"
                className="text-3xl font-semibold hover:text-gray-300 transition-colors"
                style={{ color: COLORS.lightBrown }}
                onClick={() => setIsSidebarOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/services"
                className="text-3xl font-semibold hover:text-gray-300 transition-colors"
                style={{ color: COLORS.lightBrown }}
                onClick={() => setIsSidebarOpen(false)}
              >
                Services
              </Link>
              <Link
                to="/#faqs"
                className="text-3xl font-semibold hover:text-gray-300 transition-colors"
                style={{ color: COLORS.lightBrown }}
                onClick={() => setIsSidebarOpen(false)}
              >
                FAQs
              </Link>
              <Link
                to="/blog"
                className="text-3xl font-semibold hover:text-gray-300 transition-colors"
                style={{ color: COLORS.lightBrown }}
                onClick={() => setIsSidebarOpen(false)}
              >
                Blog
              </Link>
              <Link
                to="/contact"
                className="rounded-full px-8 py-3 text-3xl font-semibold text-white transition-all hover:scale-105"
                style={{ backgroundColor: COLORS.brown }}
                onClick={() => setIsSidebarOpen(false)}
              >
                Contact Us
              </Link>
            </nav>
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;
