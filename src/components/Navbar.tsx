"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Shield, Menu, X, Github, Linkedin, MessageCircle, Instagram } from "lucide-react";

const navLinks = ["Projects", "Skills", "Experience", "Contact"];

const socials = [
  {
    name: "GitHub",
    href: "https://github.com/TAHERWAEL22",
    icon: Github,
    hoverColor: "#fff",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/taher-wael-656ab438a",
    icon: Linkedin,
    hoverColor: "#0A66C2",
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/201027935102",
    icon: MessageCircle,
    hoverColor: "#25D366",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/taher_wael_?igsh=MTc1NTY1d2ZzNDB4cQ%3D%3D&utm_source=qr",
    icon: Instagram,
    hoverColor: "#E1306C",
  },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-8">
        <Link href="/" className="flex items-center gap-2 text-xl font-black tracking-[0.2em] group">
          <Shield className="h-6 w-6 text-cyber-orange transition-transform group-hover:rotate-12" />
          <span className="bg-gradient-to-r from-white via-cyber-orange to-cyber-blue bg-clip-text text-transparent font-mono">
            TAHER
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium text-gray-400 transition-colors hover:text-cyber-orange"
            >
              {item}
            </Link>
          ))}

          {/* Social Icons Divider */}
          <div className="h-5 w-px bg-white/10" />

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            {socials.map((social) => (
              <motion.a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="text-gray-400 transition-colors"
                whileHover={{
                  scale: 1.2,
                  color: social.hoverColor,
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
              >
                <social.icon className="h-[18px] w-[18px]" />
              </motion.a>
            ))}
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="border-b border-white/10 bg-background md:hidden">
          <div className="flex flex-col items-center space-y-4 py-8">
            {navLinks.map((item) => (
              <Link
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-lg font-medium text-gray-400"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </Link>
            ))}

            {/* Mobile Social Icons */}
            <div className="flex items-center gap-5 pt-4">
              {socials.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-400"
                  whileHover={{
                    scale: 1.2,
                    color: social.hoverColor,
                    borderColor: social.hoverColor,
                  }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                >
                  <social.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
