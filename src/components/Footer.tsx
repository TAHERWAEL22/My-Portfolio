"use client";

import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, MessageCircle, Instagram } from "lucide-react";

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

const Footer = () => {
  return (
    <footer className="relative w-full pb-24 pt-16 sm:pb-16">
      {/* Neon gradient divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-orange to-transparent" />
      <div className="absolute top-[1px] left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-orange/40 to-transparent blur-sm" />

      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col items-center gap-8">
          {/* Social Icons */}
          <div className="flex items-center gap-4">
            {socials.map((social) => (
              <motion.a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-400 backdrop-blur-sm"
                whileHover={{
                  scale: 1.2,
                  color: social.hoverColor,
                  borderColor: social.hoverColor,
                  boxShadow: `0 0 20px ${social.hoverColor}40`,
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
              >
                <social.icon className="h-5 w-5" />
              </motion.a>
            ))}
          </div>

          {/* Tagline */}
          <p className="text-sm text-gray-500">
            Building the future with AI &amp; Security.
          </p>

          {/* Copyright */}
          <p className="text-xs text-gray-600">
            &copy; 2026 Taher Wael. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
