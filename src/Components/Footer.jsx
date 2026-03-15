import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12 px-8">
      {/* Top Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
        {/* Logo & About */}
        <div>
          <div className="text-2xl font-bold text-white mb-3">
            sasta<span className="text-orange-500">ticket</span>
          </div>
          <p className="text-sm leading-relaxed">
            Pakistan's leading travel platform for flights, hotels, and buses.
          </p>
        </div>

        {/* Company */}
        <div>
          <h4 className="text-white font-semibold mb-4">Company</h4>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">About Us</li>
            <li className="hover:text-white cursor-pointer">Careers</li>
            <li className="hover:text-white cursor-pointer">Press</li>
            <li className="hover:text-white cursor-pointer">Blog</li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="text-white font-semibold mb-4">Support</h4>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Help Center</li>
            <li className="hover:text-white cursor-pointer">Contact Us</li>
            <li className="hover:text-white cursor-pointer">
              Cancellation Policy
            </li>
            <li className="hover:text-white cursor-pointer">Refund Policy</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold mb-4">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li>📞 111-172-782</li>
            <li>✉ support@sastaticket.pk</li>
            <li>📍 Karachi, Pakistan</li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-700 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs">
        <p>© 2024 sastaticket.pk — All rights reserved</p>
        <div className="flex gap-4 mt-3 sm:mt-0">
          <span className="hover:text-white cursor-pointer">
            Privacy Policy
          </span>
          <span className="hover:text-white cursor-pointer">
            Terms of Service
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
