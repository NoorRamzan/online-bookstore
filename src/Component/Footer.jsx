import React from "react";
import { useNavigate } from 'react-router-dom';


const Footer = () => {
  const navigate = useNavigate();
  return (
    <footer className="bg-[#0e1628] text-white px-6 py-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        {/* Logo & Contact Info */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-3xl md:text-4xl">📚</span>
            <span className="text-xl md:text-2xl font-bold text-white">
              BookNook
            </span>
          </div>
          <ul className="text-sm space-y-2">
            <li className="flex items-center gap-2">
              <span>📍</span> Dground street no12,Fasialabad
            </li>
            <li className="flex items-center gap-2">
              <span>📧</span> booknook123@gmail.com
            </li>
            <li className="flex items-center gap-2">
              <span>📞</span> +92 34522345
            </li>
          </ul>
        </div>

        {/* Collections */}
        <div>
          <h4 className="text-lg font-semibold mb-2">COLLECTIONS</h4>
          <div className="h-[2px] w-8 bg-white mb-4"></div>
          <ul className="space-y-2 text-sm">
            <li>Educaton</li>
            <li>Business</li>
            <li>Cooking</li>
            <li>Travel</li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold mb-2">QUICK LINKS</h4>
          <div className="h-[2px] w-8 bg-white mb-4"></div>
          <ul className="space-y-2 text-sm">
            <li>About Us</li>
            <li>FAQ</li>
            <li>Shopping Guide</li>

          </ul>
        </div>

        {/* Subscribe */}
        <div>
          <h4 className="text-lg font-semibold mb-2">
            CONTACT US
          </h4>
          <div className="h-[2px] w-8 bg-white mb-4"></div>
          <div className="flex items-center bg-white rounded-md overflow-hidden">
            <input
              type="number"
              placeholder="Contact number"
              className="px-4 py-2 text-black outline-none w-full"
            />
            <button
  className="bg-[#f27c66] px-4 py-2"
  onClick={() => navigate("/contact")}
>
  <span className="text-white text-lg">📩</span>
</button>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-400">
        Copyright © 2022 BookChoix. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
