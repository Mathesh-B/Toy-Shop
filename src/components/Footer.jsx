import React from "react";

const Footer = () => {
  return (
    <footer className="bg-yellow-400 text-white py-10 mt-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-extrabold mb-2">JoyToy</h2>
          <p className="text-sm text-yellow-100">
            Bringing joy to every kid’s world with fun, creativity, and imagination!
          </p>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Contact Us</h3>
          <p className="text-sm">📍 123 Toy Street, Chennai, India</p>
          <p className="text-sm">📞 +91 98765 43210</p>
          <p className="text-sm">📧 joytoycontact@gmail.com</p>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Follow Us</h3>
          <div className="flex justify-center md:justify-start gap-4">
            <a
              href="#"
              className="w-8 h-8 bg-white/20 hover:bg-white text-yellow-400 hover:text-yellow-600 rounded-full flex items-center justify-center transition"
              aria-label="Facebook"
            >
              <i className="fab fa-facebook-f"></i>
            </a>
            <a
              href="#"
              className="w-8 h-8 bg-white/20 hover:bg-white text-yellow-400 hover:text-yellow-600 rounded-full flex items-center justify-center transition"
              aria-label="Instagram"
            >
              <i className="fab fa-instagram"></i>
            </a>
            <a
              href="#"
              className="w-8 h-8 bg-white/20 hover:bg-white text-yellow-400 hover:text-yellow-600 rounded-full flex items-center justify-center transition"
              aria-label="Twitter"
            >
              <i className="fab fa-twitter"></i>
            </a>
            <a
              href="#"
              className="w-8 h-8 bg-white/20 hover:bg-white text-yellow-400 hover:text-yellow-600 rounded-full flex items-center justify-center transition"
              aria-label="YouTube"
            >
              <i className="fab fa-youtube"></i>
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-10 border-t border-white/30 pt-4 text-center text-sm text-yellow-100">
        © {new Date().getFullYear()} JoyToy. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
