"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Mail, CheckCircle } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const subject = encodeURIComponent(`Portfolio Message from ${name}`);
    const body = encodeURIComponent(`${message} (Contact: ${email})`);
    window.location.href = `mailto:taherwael236@gmail.com?subject=${subject}&body=${body}`;

    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="w-full py-20">
      <SectionHeading kicker="Say hello" title="Get in Touch" accent="blue" align="center" />

      <Reveal y={32}>
        <div className="mx-auto max-w-4xl rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent p-8 md:p-14">
          <div className="mb-10 text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-cyber-orange/10">
              <Mail className="h-8 w-8 text-cyber-orange" />
            </div>
            <p className="text-gray-400">
              Have a project in mind or just want to say hello? Send me a message and it opens in your
              mail app.
            </p>
            <a
              href="mailto:taherwael236@gmail.com"
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-cyber-orange transition-colors hover:text-white"
            >
              taherwael236@gmail.com
            </a>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-6 py-4 text-white placeholder:text-gray-600 focus:border-cyber-orange focus:outline-none transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@example.com"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-6 py-4 text-white placeholder:text-gray-600 focus:border-cyber-orange focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Message</label>
              <textarea
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How can I help you?"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-6 py-4 text-white placeholder:text-gray-600 focus:border-cyber-orange focus:outline-none transition-colors"
              />
            </div>

            <div className="relative">
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="flex w-full items-center justify-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/20 py-4 font-bold text-emerald-400"
                  >
                    <CheckCircle className="h-5 w-5" />
                    Opening your email app…
                  </motion.div>
                ) : (
                  <motion.button
                    key="button"
                    type="submit"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex w-full items-center justify-center gap-3 rounded-xl bg-cyber-orange py-4 font-bold text-white transition-shadow hover:shadow-[0_0_30px_rgba(255,107,0,0.3)]"
                  >
                    <Send className="h-5 w-5" />
                    Open in your mail app
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </form>
        </div>
      </Reveal>
    </section>
  );
};

export default Contact;
