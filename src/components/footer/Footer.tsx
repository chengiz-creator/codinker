// src/components/footer/Footer.tsx
import React from "react";
import { motion } from "framer-motion";
import { Twitter, Facebook, Linkedin } from "lucide-react";
import Logo from "../common/Logo";
import { TextHoverEffect } from "../ui/text-hover-effect";

const Footer: React.FC = () => {
  return (
    <motion.footer
      className="bg-black py-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Branding */}
          <div>
            <Logo />
            <p className="text-gray-300 mt-4">
              Codinker delivers innovative cloud and web development solutions.
            </p>
          </div>
          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-white">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {["Home", "Blog", "Pricing", "Contact Us"].map((item) => (
                <li key={item}>
                  <a
                    href={`/${item.toLowerCase()}`}
                    className="text-gray-300 hover:text-primary-500 transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {/* Social Media */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-white">Follow Us</h3>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-gray-300 hover:text-primary-500 transition-colors"
              >
                <Twitter className="h-6 w-6" aria-hidden="true" />
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-primary-500 transition-colors"
              >
                <Facebook className="h-6 w-6" aria-hidden="true" />
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-primary-500 transition-colors"
              >
                <Linkedin className="h-6 w-6" aria-hidden="true" />
              </a>
            </div>
          </div>
          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-white">
              Contact Us
            </h3>
            <p className="text-gray-300">Email: thecodinker@gmail.com</p>
            <p className="text-gray-300">Phone: +91 94031 13656</p>
          </div>
        </div>
        <div className="h-[20rem] flex items-center justify-center">
          <TextHoverEffect text="Codinker" />
        </div>
        {/* Copyright */}
        <div className="mt-8 text-center text-gray-500">
          &copy; {new Date().getFullYear()} Codinker. All rights reserved.
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
