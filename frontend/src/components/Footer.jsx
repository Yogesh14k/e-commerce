import React from "react";
import { Mail, Phone } from "lucide-react";
import { FaYoutube, FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-6 text-center md:text-left py-5">
        <div className="flex-1 min-w-62.5">
          <h3 className="text-xl font-semibold mb-4 text-white">Contact Us</h3>
          <p className="flex items-center justify-center md:justify-start gap-2 mb-2 text-gray-400">
            <Phone size={16} />
            Phone : +91 9626811885
          </p>

          <p className="flex items-center justify-center md:justify-start gap-2 mb-2 text-gray-400">
            {" "}
            <Mail size={16} />
            Email : saravanakumarv88@gmail.com
          </p>
        </div>
        <div className="flex-1 min-w-62.5 items-center gap-4">
          <h3 className="text-xl font-semibold mb-4 text-white">Follow Me</h3>
          <div className="flex gap-4 text-center justify-center md:justify-start">
            <a
              href="#"
              target="_blank"
              className="w-7 h-7 transition-transform text-gray-400 duration-300 hover:scale-110 hover:text-blue-500"
            >
              <FaGithub />
            </a>
            <a
              href="#"
              target="_blank"
              className="w-7 h-7 transition-transform text-gray-400 duration-300 hover:scale-110 hover:text-blue-500"
            >
              <FaLinkedin />
            </a>
            <a
              href="#"
              target="_blank"
              className="w-7 h-7 transition-transform text-gray-400 duration-300 hover:scale-110 hover:text-red-500"
            >
              <FaYoutube />
            </a>
            <a
              href="#"
              target="_blank"
              className="w-7 h-7 transition-transformtext-gray-400 duration-300 hover:scale-110 hover:text-pink-500"
            >
              <FaInstagram />
            </a>
          </div>
        </div>
        <div className="flex-1 min-w-62.5">
          <h3 className="text-xl font-semibold mb-4 text-white">About</h3>
          <p className="text-gray-400 leading-relaxed">
            Providing Professional e-commerce solution to help you to grow your
            online business.
          </p>
        </div>
      </div>
      <div className="border-t border-gray-700 p-4 text-gray-400 text-center text-sm">
        &copy; 2026 Shopping Hub. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
