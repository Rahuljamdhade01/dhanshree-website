
import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram, faFacebook, faLinkedin, faGithub} from "@fortawesome/free-brands-svg-icons";
import { Link } from "react-router-dom";



export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 text-white">
      {/* Main Footer Content */}
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        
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
                  <li>
                <Link to="/helpFaq" className="hover:text-white">
                  Help & FAQ
                </Link>
              </li>
              <li>
                <Link to="/privacypolicy" className="hover:text-white">
                  Privacy And Policy
                </Link>
              </li>
          </ul>
        </div>


        {/* Contact Section */}
        <div>
          <h4 className="font-semibold text-lg mb-3">Contact</h4>
          <ul className="space-y-2 text-sm text-gray-200">
            <li>
              <a
                href="mailto:hello@acme.co"
                className="hover:text-white transition-colors" >
               dhanashreetechnologiesindia@gmail.com
              </a>
            </li>
            <li>
              <a
                href="tel:+919096196241"
                className="hover:text-white transition-colors" >
                +91 90961 96241
              </a>
            </li>
          </ul>
    

        </div>

        {/* Social Media Section */}
<div>
  <h4 className="font-semibold text-lg mb-3">Social Media</h4>
  <ul className="flex gap-4 text-gray-200 text-3xl">
   
    {/* Facebook */}
    <li>
      <a href="https://instagram.com" target="_blank" rel="noreferrer">
        <FontAwesomeIcon
        icon={faInstagram}
        size="lg"
        className="hover:text-white cursor-pointer"
      />
      </a>
    </li>
   
   
    {/* Facebook */}
    <li>
      <a href="https://facebook.com" target="_blank" rel="noreferrer">
        <FontAwesomeIcon
          icon={faFacebook}
          className="hover:text-white cursor-pointer"
        />
      </a>
    </li>

    {/* LinkedIn */}
    <li>
      <a href="https://linkedin.com" target="_blank" rel="noreferrer">
        <FontAwesomeIcon
          icon={faLinkedin}
          className="hover:text-white cursor-pointer"
        />
      </a>
    </li>

    {/* GitHub */}
    <li>
      <a href="https://github.com" target="_blank" rel="noreferrer">
        <FontAwesomeIcon
          icon={faGithub}
          className="hover:text-white cursor-pointer"
        />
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



