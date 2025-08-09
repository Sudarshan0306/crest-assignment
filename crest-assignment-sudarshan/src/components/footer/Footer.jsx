import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-white text-gray-800 pt-10 pb-6">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 grid-cols-1 gap-8">
        {/* Social Section */}
        <div>
          <p className="text-sm mb-4">
            Say goodbye to shipping woes <br /> and say hello to the Ship Cause Pros.
          </p>
          <div className="flex gap-4 text-orange-500 text-xl">
            <FaFacebookF />
            <FaInstagram />
            <FaTwitter />
            <FaYoutube />
          </div>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-semibold text-purple-700 mb-2">Links</h4>
          <ul className="space-y-1 text-sm">
            <li>About</li>
            <li>Contact</li>
            <li>Integrations</li>
            <li>Features</li>
            <li>Blog</li>
            <li>Quick Quote</li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h4 className="font-semibold text-purple-700 mb-2">Resources</h4>
          <ul className="space-y-1 text-sm">
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
            <li>FAQ</li>
          </ul>
        </div>

        {/* Actions */}
        <div>
          <h4 className="font-semibold text-purple-700 mb-2">Actions</h4>
          <ul className="space-y-1 text-sm mb-4">
            <li>Sign Up</li>
            <li>Log in</li>
            <li>Careers</li>
          </ul>
          <div className="bg-gray-100 px-4 py-3 rounded-lg flex items-center gap-3 max-w-xs">
            <div className="bg-purple-700 text-white rounded-full p-2">
              <FaFacebookF />
            </div>
            <p className="text-sm font-bold text-purple-800 leading-tight">
              JOIN OUR <br />
              FACEBOOK COMMUNITY
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="text-center text-sm mt-10 border-t pt-4 text-gray-600">
        © 2023 Ship Cause
      </div>
    </footer>
  );
};

export default Footer;
