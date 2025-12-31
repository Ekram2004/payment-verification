import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 py-12">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        <div>
          <h3 className="font-bold text-lg mb-4">Verified Pay Ethiopia</h3>
          <p className="text-gray-500 text-sm leading-relaxed">
            Building trust in the digital economy. We help small businesses get
            paid safely and accurately.
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-4">Support</h4>
          <ul className="text-gray-500 text-sm space-y-2">
            <li>Help Center</li>
            <li>Report a Scam</li>
            <li>Contact Us</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4">Legal</h4>
          <ul className="text-gray-500 text-sm space-y-2">
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
          </ul>
        </div>
      </div>
      <div className="mt-12 text-center text-gray-400 text-xs">
        © 2025 Verified Pay. Made for Addis Ababa.
      </div>
    </footer>
  );
};

export default Footer;
