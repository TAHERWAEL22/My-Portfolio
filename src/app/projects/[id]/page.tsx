"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Github, ExternalLink, Shield, Cpu, BrainCircuit, ShoppingCart, Mic, List, Code, Globe, Zap, Layout, Layers, Sparkles } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useParams, notFound } from "next/navigation";
import { projects } from "@/constants/projects";
import { cn } from "@/lib/utils";

const sanadShots = [
  {
    src: "/sanad/home.webp",
    title: "Individual home",
    caption: "Requests, doctors and payments on one screen.",
  },
  {
    src: "/sanad/request.webp",
    title: "New request",
    caption: "Type, city, details, or speak it instead of typing.",
  },
  {
    src: "/sanad/map.webp",
    title: "Volunteer map",
    caption: "Nearby requests on the map, filtered by type.",
  },
  {
    src: "/sanad/price-offer.webp",
    title: "Doctor price offer",
    caption: "Accept the offer, send a counter offer, or refuse.",
  },
];

const helalShots = [
  {
    src: "/helal/storefront.webp",
    title: "Storefront",
    caption: "Product grid with stock status on every card, search and a cart that survives a reload.",
    ratio: "1440/900",
  },
  {
    src: "/helal/cart.webp",
    title: "Cart drawer",
    caption: "Slides in over the page: quantities, per-line prices and the running total.",
    ratio: "1440/900",
  },
  {
    src: "/helal/checkout.webp",
    title: "Checkout",
    caption: "Customer details, cash or online payment, and an order summary priced from the cart.",
    ratio: "1440/900",
  },
];

const ProjectDetail = () => {
  const params = useParams();
  const project = projects.find((p) => p.id === params.id);

  if (!project) {
    notFound();
  }

  const isHelal = project.id === 'helal';
  const isAria = project.id === 'aria';
  const isZamak = project.id === 'zamak';
  const isSanad = project.id === 'sanad';

  // A testing engagement is not a build: it has a scope and a method, not a
  // stack and an architecture, so its case study uses its own section names.
  const headings = isZamak
    ? {
        badge: "Client Work - Testing",
        overview: "The Engagement",
        tech: "Testing Scope",
        features: "What Was Tested",
        architecture: "How It Was Run",
        summary: "The Engagement",
      }
    : {
        badge: "Project Case Study",
        overview: "What It Is",
        tech: "The Stack",
        features: "What It Does",
        architecture: "How It's Built",
        summary: "What It Is",
      };

  const sections = [
    { id: "summary", title: isAria ? "The Vision" : isZamak ? "The Engagement" : headings.overview, icon: <Globe className="h-4 w-4" /> },
    { id: "tech", title: isAria ? "AI Architecture" : headings.tech, icon: <Cpu className="h-4 w-4" /> },
    { id: "features", title: isAria ? "Intelligence" : headings.features, icon: <Zap className="h-4 w-4" /> },
    { id: "architecture", title: isAria ? "Security Protocols" : headings.architecture, icon: <Shield className="h-4 w-4" /> },
    isHelal ? { id: "gallery", title: "Screens", icon: <Sparkles className="h-4 w-4" /> } : null,
    isSanad ? { id: "screens", title: "Screens", icon: <Layers className="h-4 w-4" /> } : null,
    project.documentation?.codeSnippet ? { id: "code", title: isAria ? "System Prompt" : "Core Logic", icon: <Code className="h-4 w-4" /> } : null,
  ].filter(Boolean) as { id: string, title: string, icon: React.ReactNode }[];

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={cn(
        "relative min-h-screen text-foreground transition-colors duration-1000",
        isHelal ? "bg-[#080808]" : isAria ? "bg-[#050505]" : "bg-[#050505]"
      )}
    >
      {/* High-end Background Effect */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className={cn(
          "absolute top-0 left-1/4 h-[600px] w-[600px] rounded-full blur-[140px] opacity-20 transition-colors duration-1000",
          isHelal ? "bg-white/10" : isAria ? "bg-cyber-orange/15" : "bg-cyber-orange/10"
        )} />
        <div className={cn(
          "absolute bottom-0 right-1/4 h-[600px] w-[600px] rounded-full blur-[140px] opacity-20 transition-colors duration-1000",
          isHelal ? "bg-cyber-blue/10" : isAria ? "bg-cyber-orange/5" : "bg-cyber-blue/10"
        )} />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-8">
        {/* Navigation */}
        <Link 
          href="/#projects" 
          className="group mb-12 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.3em] text-gray-500 transition-colors hover:text-cyber-orange"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-2" />
          Back to Portfolio
        </Link>

        <div className="flex flex-col gap-16 lg:flex-row">
          {/* Sticky Sidebar */}
          <aside className="hidden w-72 lg:block">
            <div className="sticky top-24 space-y-8">
              <div>
                <h3 className="mb-4 text-[10px] font-bold uppercase tracking-[0.4em] text-gray-600">Case Study Sections</h3>
                <nav className="flex flex-col gap-1">
                  {sections.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="flex items-center gap-3 rounded-lg border border-transparent px-4 py-3 text-[13px] font-medium text-gray-500 transition-all hover:bg-white/5 hover:text-white"
                    >
                      <span className={cn(
                        "transition-colors",
                        isHelal ? "text-white/40" : "text-cyber-orange/60"
                      )}>{section.icon}</span>
                      {section.title}
                    </a>
                  ))}
                </nav>
              </div>

              <div className={cn(
                "rounded-3xl border border-white/5 bg-white/[0.02] p-8 backdrop-blur-xl",
                isHelal && "border-white/10"
              )}>
                <project.icon className={cn(
                  "mb-6 h-10 w-10",
                  isHelal ? "text-white" : "text-cyber-orange"
                )} />
                <h4 className="mb-6 text-lg font-bold text-white">{project.title}</h4>
                <div className="flex flex-col gap-3">
                  {project.link && project.link !== "#" && (
                    <a 
                      href={project.link} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className={cn(
                        "flex items-center justify-center gap-2 rounded-xl py-3 text-xs font-bold uppercase tracking-widest transition-all",
                        isHelal 
                          ? "bg-white text-black hover:bg-white/90 shadow-[0_0_20px_rgba(255,255,255,0.2)]" 
                          : "bg-cyber-orange text-white hover:shadow-[0_0_20px_rgba(255,107,0,0.3)]"
                      )}
                    >
                      <ExternalLink className="h-4 w-4" />
                      Live Site
                    </a>
                  )}
                  {project.github && project.github !== "#" && (
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 py-3 text-xs font-bold uppercase tracking-widest text-white transition-all hover:bg-white/10"
                    >
                      <Github className="h-4 w-4" />
                      Source Code
                    </a>
                  )}
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1 space-y-24">
            <header className="space-y-8">
              {isAria ? (
                <div className="flex flex-col gap-12 lg:flex-row lg:items-center">
                  <div className="flex-1 space-y-8">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="inline-block rounded-full border border-cyber-orange/20 bg-cyber-orange/5 px-4 py-1 text-[10px] font-bold uppercase tracking-[0.3em] text-cyber-orange"
                    >
                      Flagship AI Project
                    </motion.div>
                    <h1 className="text-5xl font-black tracking-tighter text-white sm:text-7xl lg:text-8xl">
                      {project.title}
                    </h1>
                    <p className="text-xl font-light tracking-wide text-cyber-orange/80">
                      Where Artificial Intelligence Meets Physical Excellence.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {project.tags.map((tag) => (
                        <span key={tag} className="rounded-full border border-white/5 bg-white/[0.03] px-6 py-2 text-xs font-medium text-gray-400">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <motion.div 
                    initial={{ opacity: 0, y: 30, rotateY: 15, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, rotateY: -5, scale: 1 }}
                    whileHover={{ rotateY: 0, scale: 1.05 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="relative aspect-[1.5/1] w-full max-w-xl overflow-hidden rounded-2xl border border-cyber-orange/30 bg-black/40 shadow-[0_0_50px_rgba(255,107,0,0.15)] group"
                  >
                    {isAria ? (
                      <Image
                        src="/aria-dashboard.png"
                        alt={`${project.title} Dashboard`}
                        fill
                        className="object-cover transition-all duration-700 group-hover:scale-105"
                        priority
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    ) : project.image ? (
                      <Image
                        src={project.image}
                        alt={`${project.title} Dashboard`}
                        fill
                        className="object-cover transition-all duration-700 group-hover:scale-105"
                        priority
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-cyber-orange/20 text-xs font-bold uppercase tracking-[0.5em]">
                        Dashboard Preview
                      </div>
                    )}
                    
                    {/* Bottom-Left Emphasized Glow (Matching Image Style) */}
                    <motion.div 
                      animate={{ 
                        opacity: [0.3, 0.6, 0.3],
                        scale: [1, 1.2, 1]
                      }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-cyber-orange/30 blur-[40px] pointer-events-none"
                    />

                    {/* Technical Scanline Effect */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,rgba(0,0,0,0.1)_50%)] bg-[length:100%_4px] pointer-events-none opacity-20" />

                    {/* Cyan/Orange Outer Glow */}
                    <div className="absolute -inset-1 -z-10 bg-gradient-to-tr from-cyber-orange/30 via-transparent to-cyber-blue/20 blur-2xl opacity-40 group-hover:opacity-70 transition-opacity duration-500" />
                  </motion.div>
                </div>
              ) : (
                <>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={cn(
                      "inline-block rounded-full border px-4 py-1 text-[10px] font-bold uppercase tracking-[0.3em]",
                      isHelal 
                        ? "border-white/20 bg-white/5 text-white" 
                        : "border-cyber-orange/20 bg-cyber-orange/5 text-cyber-orange"
                    )}
                  >
                    {headings.badge}
                  </motion.div>
                  <h1 className="text-5xl font-black tracking-tighter text-white sm:text-7xl lg:text-8xl">
                    {project.title}
                  </h1>
                  <div className="flex flex-wrap gap-3">
                    {project.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-white/5 bg-white/[0.03] px-6 py-2 text-xs font-medium text-gray-400">
                        {tag}
                      </span>
                    ))}
                  </div>
                </>
              )}
            </header>

            {!isAria && project.image && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="group relative mb-24 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-cyber-orange/20 bg-black/40 shadow-[0_0_50px_rgba(255,107,0,0.12)]"
              >
                <Image
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 1100px"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </motion.div>
            )}

            {isSanad && (
              <section id="screens" className="mb-24 scroll-mt-24 space-y-8">
                <div className="flex items-center gap-6">
                  <h2 className="text-2xl font-bold tracking-tight text-white">Screens from the running app</h2>
                  <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
                </div>
                <p className="max-w-2xl text-sm leading-relaxed text-gray-500">
                  The app and the admin panel running on a local build with seed
                  data: test accounts only, no real users. The interface is
                  Arabic with an English toggle, and light and dark themes.
                </p>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {sanadShots.map((shot) => (
                    <figure key={shot.src} className="space-y-3">
                      <div className="relative aspect-[390/844] overflow-hidden rounded-2xl border border-white/10 bg-black/40">
                        <Image
                          src={shot.src}
                          alt={`Sanad: ${shot.title}`}
                          fill
                          sizes="(max-width: 640px) 45vw, 22vw"
                          className="object-cover object-top"
                        />
                      </div>
                      <figcaption className="space-y-1">
                        <p className="text-sm font-semibold text-white">{shot.title}</p>
                        <p className="text-xs leading-relaxed text-gray-500">{shot.caption}</p>
                      </figcaption>
                    </figure>
                  ))}
                </div>
                <figure className="space-y-3 pt-4">
                  <div className="relative aspect-[1440/1000] overflow-hidden rounded-2xl border border-white/10 bg-black/40">
                    <Image
                      src="/sanad/admin.webp"
                      alt="Sanad admin panel: requests overview"
                      fill
                      sizes="(max-width: 1024px) 100vw, 1100px"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="space-y-1">
                    <p className="text-sm font-semibold text-white">Admin panel</p>
                    <p className="text-xs leading-relaxed text-gray-500">
                      Requests with payment and negotiation status, the platform
                      fee on each one, plus users, reports, specialties and the
                      activity log. Arabic and English.
                    </p>
                  </figcaption>
                </figure>
              </section>
            )}

            {/* Documentation Content */}
            <div className="space-y-32">
              <section id="summary" className="scroll-mt-24 space-y-8">
                <div className="flex items-center gap-6">
                  <h2 className="text-2xl font-bold tracking-tight text-white">{isAria ? "The Vision" : headings.overview}</h2>
                  <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
                </div>
                <div className="prose prose-invert max-w-none">
                  {isAria ? (
                    <div className="space-y-6">
                      <p className="text-xl leading-relaxed text-gray-400 font-light italic border-l-2 border-cyber-orange/30 pl-6">
                        {project.documentation?.summary}
                      </p>
                      <div className="grid gap-8 pt-8 md:grid-cols-2">
                        <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-8">
                          <h4 className="mb-4 text-sm font-bold uppercase tracking-widest text-cyber-orange">The Problem</h4>
                          <p className="text-gray-400 font-light leading-relaxed">
                            Generic fitness apps lack personalization and real-time interaction, often leading to unmotivated users and stagnant progress.
                          </p>
                        </div>
                        <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-8">
                          <h4 className="mb-4 text-sm font-bold uppercase tracking-widest text-cyber-blue">The Solution</h4>
                          <p className="text-gray-400 font-light leading-relaxed">
                            ARIA provides a 24/7 interactive coach that adapts to the user's progress, answering immediate questions and adjusting plans on the fly.
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <p className="text-xl leading-relaxed text-gray-400 font-light">
                      {project.documentation?.summary || project.description}
                    </p>
                  )}
                </div>
              </section>

              <section id="tech" className="scroll-mt-24 space-y-12">
                <div className="flex items-center gap-6">
                  <h2 className="text-2xl font-bold tracking-tight text-white">{headings.tech}</h2>
                  <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {(project.documentation?.techStack || project.tags).map((tech, i) => (
                    <motion.div 
                      key={tech} 
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="group flex items-center gap-4 rounded-2xl border border-white/5 bg-white/[0.02] p-6 transition-all hover:bg-white/[0.05] hover:border-white/10"
                    >
                      <div className={cn(
                        "flex h-12 w-12 items-center justify-center rounded-xl transition-transform group-hover:scale-110",
                        isHelal ? "bg-white/10 text-white" : "bg-cyber-blue/10 text-cyber-blue"
                      )}>
                        <Layers className="h-6 w-6" />
                      </div>
                      <span className="text-sm font-bold text-gray-300">{tech}</span>
                    </motion.div>
                  ))}
                </div>
              </section>

              <section id="features" className="scroll-mt-24 space-y-12">
                <div className="flex items-center gap-6">
                  <h2 className="text-2xl font-bold tracking-tight text-white">{isAria ? "Intelligence" : headings.features}</h2>
                  <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
                </div>
                <div className={cn(
                  isAria ? "grid gap-6 sm:grid-cols-2" : "grid gap-8"
                )}>
                  {(project.documentation?.features || []).map((feature, i) => {
                    const [title, ...desc] = feature.split(':');
                    return (
                      <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        key={i} 
                        className={cn(
                          "group relative flex gap-8 rounded-[2rem] border border-white/5 bg-gradient-to-br from-white/[0.02] to-transparent p-10 transition-all hover:bg-white/[0.04]",
                          isAria && "p-8"
                        )}
                      >
                        <div className={cn(
                          "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-xl font-black transition-all group-hover:scale-110",
                          isHelal ? "bg-white/10 text-white" : isAria ? "bg-cyber-orange/10 text-cyber-orange" : "bg-cyber-orange/10 text-cyber-orange"
                        )}>
                          {String(i + 1).padStart(2, '0')}
                        </div>
                        <div className="space-y-2">
                          <h3 className="text-xl font-bold text-white transition-colors">{title}</h3>
                          <p className="text-lg leading-relaxed text-gray-400 font-light">{desc.join(':')}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </section>

              {isHelal && (
                <section id="gallery" className="scroll-mt-24 space-y-8">
                  <div className="flex items-center gap-6">
                    <h2 className="text-2xl font-bold tracking-tight text-white">Screens from the running app</h2>
                    <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
                  </div>
                  <p className="max-w-2xl text-sm leading-relaxed text-gray-500">
                    The store running locally from the public repo. The Supabase
                    project is paused, so the catalog is a local mock: product
                    rows and photos come from a demo dataset, and checkout was
                    not run against a live database.
                  </p>
                  <div className="grid gap-6 sm:grid-cols-2">
                    {helalShots.map((shot) => (
                      <figure key={shot.src} className="space-y-3">
                        <div
                          className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/40"
                          style={{ aspectRatio: shot.ratio }}
                        >
                          <Image
                            src={shot.src}
                            alt={`Helal Store: ${shot.title}`}
                            fill
                            sizes="(max-width: 640px) 100vw, 50vw"
                            className="object-cover object-top"
                          />
                        </div>
                        <figcaption className="space-y-1">
                          <p className="text-sm font-semibold text-white">{shot.title}</p>
                          <p className="text-xs leading-relaxed text-gray-500">{shot.caption}</p>
                        </figcaption>
                      </figure>
                    ))}
                    <figure className="space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        {["/helal/mobile-home.webp", "/helal/mobile-products.webp"].map((src, i) => (
                          <div
                            key={src}
                            className="relative aspect-[390/844] overflow-hidden rounded-2xl border border-white/10 bg-black/40"
                          >
                            <Image
                              src={src}
                              alt={`Helal Store on a phone: ${i === 0 ? "home" : "products"}`}
                              fill
                              sizes="25vw"
                              className="object-cover object-top"
                            />
                          </div>
                        ))}
                      </div>
                      <figcaption className="space-y-1">
                        <p className="text-sm font-semibold text-white">Phone</p>
                        <p className="text-xs leading-relaxed text-gray-500">
                          Home and product listing at 390px, the width most of this store's traffic would arrive at.
                        </p>
                      </figcaption>
                    </figure>
                  </div>
                </section>
              )}

              <section id="architecture" className="scroll-mt-24 space-y-12">
                <div className="flex items-center gap-6">
                  <h2 className="text-2xl font-bold tracking-tight text-white">{isAria ? "Security & Reliability" : headings.architecture}</h2>
                  <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
                </div>
                <div className="relative overflow-hidden rounded-[2.5rem] border border-white/5 bg-white/[0.02] p-12 backdrop-blur-3xl">
                  <div className="absolute top-0 right-0 p-8 opacity-10">
                    <Layout className={cn(
                      "h-32 w-32",
                      isHelal ? "text-white" : isAria ? "text-cyber-orange" : "text-cyber-blue"
                    )} />
                  </div>
                  <div className="relative z-10 space-y-6">
                    <p className="text-xl leading-relaxed text-gray-400 font-light italic">
                      {project.documentation?.architecture}
                    </p>
                    {isAria && (
                      <div className="flex flex-wrap gap-4 pt-4">
                        <div className="flex items-center gap-2 rounded-lg bg-cyber-orange/5 px-4 py-2 text-xs font-bold text-cyber-orange">
                          <Shield className="h-4 w-4" />
                          API Key Protection
                        </div>
                        <div className="flex items-center gap-2 rounded-lg bg-cyber-blue/5 px-4 py-2 text-xs font-bold text-cyber-blue">
                          <Shield className="h-4 w-4" />
                          System Prompt Protection
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </section>

              {project.documentation?.codeSnippet && (
                <section id="code" className="scroll-mt-24 space-y-12">
                  <div className="flex items-center gap-6">
                    <h2 className="text-2xl font-bold tracking-tight text-white">Core Logic Preview</h2>
                    <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
                  </div>
                  <div className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0A0A0A] p-1">
                    <div className="flex items-center justify-between border-b border-white/5 bg-white/[0.02] px-6 py-4">
                      <div className="flex gap-2">
                        <div className="h-3 w-3 rounded-full bg-red-500/20" />
                        <div className="h-3 w-3 rounded-full bg-yellow-500/20" />
                        <div className="h-3 w-3 rounded-full bg-green-500/20" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-gray-600">SecureEngine.ts</span>
                    </div>
                    <pre className="overflow-x-auto p-8 text-sm leading-relaxed text-white/70">
                      <code>{project.documentation.codeSnippet}</code>
                    </pre>
                  </div>
                </section>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.main>
  );
};

export default ProjectDetail;
