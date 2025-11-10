
import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 text-white">
      {/* Main Footer Content */}
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Company Info */}
        <div>
          <h3 className="font-semibold text-xl tracking-wide">
            Dhanashree Technologies
          </h3>
          <p className="text-sm text-gray-200 mt-3 leading-relaxed">
            Building delightful software products that scale.  
            Based in <span className="font-medium">Pune, India</span>.
          </p>
        </div>

        {/* Services Section */}
        <div>
          <h4 className="font-semibold text-lg mb-3">Services</h4>
          <ul className="space-y-2 text-sm text-gray-200">
            <li className="hover:text-white transition-colors">Web & Mobile Apps</li>
            <li className="hover:text-white transition-colors">Cloud Migration</li>
            <li className="hover:text-white transition-colors">UI/UX Design</li>
          </ul>
        </div>

        {/* Contact Section */}
        <div>
          <h4 className="font-semibold text-lg mb-3">Contact</h4>
          <ul className="space-y-2 text-sm text-gray-200">
            <li>
              <a
                href="mailto:hello@acme.co"
                className="hover:text-white transition-colors"
              >
                dhanashreetech@gmail.com
              </a>
            </li>
            <li>
              <a
                href="tel:+911234567890"
                className="hover:text-white transition-colors"
              >
                +91 1234567890
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/20 bg-black/10 backdrop-blur-sm text-center py-4 text-sm text-gray-200">
        © {new Date().getFullYear()}{" "}
        <span className="font-medium text-white">Dhanashree Technologies</span> 
      </div>
    </footer>
  );
}



