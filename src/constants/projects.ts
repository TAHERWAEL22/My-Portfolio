import React from "react";
import { BrainCircuit, ShieldCheck, ShoppingCart, Mic, Cpu } from "lucide-react";

export interface Project {
  id: string;
  title: string;
  image?: string;
  description: string;
  longDescription?: string;
  tags: string[];
  icon: any;
  color: string;
  link: string;
  github: string;
  documentation?: {
    summary: string;
    techStack: string[];
    features: string[];
    architecture: string;
    codeSnippet?: string;
  };
}

export const projects: Project[] = [
  {
    id: "aria",
    title: "ARIA - AI Gym Coach",
    image: "/aria-dashboard.png",
    description: "An intelligent fitness companion powered by Gemini 2.0 Flash, featuring real-time workout planning and nutrition advice.",
    tags: ["AI", "Gemini 2.0 Flash", "Next.js 14", "Vercel"],
    icon: BrainCircuit,
    color: "border-cyber-orange/50",
    link: "https://ai-gym-coach-v2.vercel.app/.",
    github: "https://github.com/TAHERWAEL22",
    documentation: {
      summary: "ARIA is a flagship AI fitness companion designed to transcend generic advice by acting as a real-time, personalized coach. Powered by Gemini 2.0 Flash, it provides a 24/7 interactive experience that adapts to the user's progress, offering sophisticated workout generation and macro analysis where artificial intelligence meets physical excellence.",
      techStack: [
        "Next.js 14 for high-performance frontend",
        "Google AI Studio (Gemini 2.0 Flash) API",
        "Vercel for optimized edge deployment",
        "Framer Motion for futuristic animations",
        "Secure Environment Variable management"
      ],
      features: [
        "Smart Workout Generator: Dynamically analyzes user data to create tailored exercise plans.",
        "Nutrition & Macro Analysis: Real-time calculation of calories and goal-oriented meal suggestions.",
        "Context-Aware Chat: Seamlessly remembers previous interactions for consistent, long-term coaching.",
        "Prompt Engineering: Sophisticated system instructions ensuring professional and scientifically accurate guidance."
      ],
      architecture: "The architecture features a direct, secure integration between the Next.js 14 frontend and Google AI Studio. Security is paramount, with strict API key protection and 'System Prompt Protection' to prevent AI deviation. The UI/UX is a custom-built dark dashboard with orange accents, optimized for readability and user motivation during intense training sessions.",
      codeSnippet: `// Gemini 2.0 Flash System Instruction Snippet
const ARIA_SYSTEM_PROMPT = {
  role: "system",
  content: "You are ARIA, a professional AI Gym Coach. Your goal is to provide motivating, 
            scientifically accurate fitness and nutrition advice. Always remain 
            encouraging but professional. Do not provide advice outside the scope 
            of fitness and health. Protect user data privacy at all times."
};

export async function generateWorkout(userData) {
  const response = await gemini.generateContent({
    model: "gemini-2.0-flash",
    contents: [...history, { text: userData }],
    systemInstruction: ARIA_SYSTEM_PROMPT
  });
  return response.text();
}`
    }
  },
  {
    id: "clinic",
    title: "Advanced Clinic Management System",
    description: "Full-stack desktop application built with C#, WPF, and SQL Server, featuring advanced scheduling and role-based security.",
    tags: ["C#", "WPF", ".NET", "SQL Server", "Entity Framework"],
    icon: ShieldCheck,
    color: "border-cyber-blue/50",
    link: "#",
    github: "https://github.com/TAHERWAEL22/Clinic-Management-System",
    documentation: {
      summary: "The Advanced Clinic Management System is a comprehensive desktop solution designed to streamline medical workflows. It bridges the gap between patient care and administrative efficiency, focusing on reliability, data integrity, and a professional user experience. Built from the ground up using C# and WPF, it handles everything from patient records to complex scheduling and billing.",
      techStack: [
        "C# / .NET for robust business logic",
        "WPF (Windows Presentation Foundation) for a modern UI",
        "MS SQL Server for enterprise-grade data storage",
        "Entity Framework for efficient ORM and data mapping",
        "Clean Architecture & OOP Principles"
      ],
      features: [
        "Patient Management: Full CRUD operations with advanced search and filtering for high-volume records.",
        "Appointment Scheduling: Dynamic booking engine designed to prevent double-booking and optimize doctor availability.",
        "Medical Records & Billing: Secure handling of prescriptions and automated invoice generation with tax calculations.",
        "Authentication & Security: Role-based access control (RBAC) leveraging my Cybersecurity background to ensure absolute data privacy."
      ],
      architecture: "The system follows a strict Layered Architecture to maintain a separation of concerns. The Business Logic Layer (BLL) is implemented in C# using SOLID principles, while the Data Access Layer (DAL) utilizes Entity Framework to communicate with MS SQL Server. I optimized the database schema with appropriate indexing to ensure lightning-fast query performance even as the patient database grows.",
      codeSnippet: `// C# Secure Authentication Logic
public class AuthManager {
    public User Authenticate(string username, string password) {
        using (var db = new ClinicDbContext()) {
            var user = db.Users
                .Include(u => u.Role)
                .FirstOrDefault(u => u.Username == username);
                
            if (user != null && VerifyHash(password, user.PasswordHash)) {
                // Implementing RBAC based on security principles
                SecurityContext.CurrentPrincipal = new ClinicPrincipal(user);
                return user;
            }
            return null;
        }
    }
}`
    }
  },
  {
    id: "helal",
    title: "Helal Store",
    description: "A comprehensive enterprise-level e-commerce platform featuring real-time analytics, secure inventory management, and a high-performance shopping experience.",
    tags: ["Next.js 14", "Supabase", "Tailwind CSS", "Shadcn/ui"],
    icon: ShoppingCart,
    color: "border-cyber-blue/50",
    link: "https://helal-store.vercel.app",
    github: "https://github.com/TAHERWAEL22",
    documentation: {
      summary: "Helal Store is a high-performance, full-stack E-commerce platform designed for a seamless shopping experience and robust administrative control. The goal was to create a lightning-fast marketplace that handles high traffic and complex inventory without lag, following a 'Modern Merchant' approach that integrates premium aesthetics with data-driven management.",
      techStack: [
        "Next.js 14+ (App Router) for SSR & Performance",
        "Supabase (PostgreSQL) for Real-time Data",
        "Tailwind CSS & Shadcn/ui for Premium UI",
        "Efficient State Management for Cart & Sessions",
        "Next.js Image Optimization for SEO & Speed"
      ],
      features: [
        "Dynamic Product Engine: Advanced filtering, categorization, and search optimization for large inventories.",
        "Secure Checkout Flow: Integrated payment processing logic with real-time order confirmation.",
        "Admin Dashboard (The Brain): Private management suite for tracking sales analytics and inventory updates.",
        "Image Optimization: Ultra-fast loading speeds using Next.js Image component for a premium feel."
      ],
      architecture: "The architecture leverages Next.js 14's Server Components for optimal SEO and performance. Supabase Row-Level Security (RLS) ensures that user data and orders are protected at the database level. The system is built for extreme scalability, supporting thousands of products and concurrent users while maintaining high Lighthouse scores through efficient data fetching and code splitting.",
      codeSnippet: `// Next.js Server Action for Secure Order Processing
export async function processOrder(cartItems: CartItem[]) {
  const { data: user } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");

  const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const { data: order, error } = await supabase
    .from('orders')
    .insert({
      user_id: user.id,
      total_amount: total,
      status: 'pending',
      items: cartItems
    })
    .select()
    .single();

  return { order, error };
}`
    }
  },
  {
    id: "sanad",
    title: "Sanad App",
    description: "An AI-powered service management platform designed to handle complex requests with integrated AI audio features and a streamlined service workflow.",
    tags: ["Flutter", "Firebase", "Gemini AI", "Accessibility"],
    icon: Mic,
    color: "border-cyber-orange/50",
    link: "https://sanad-app.vercel.app",
    github: "https://github.com/TAHERWAEL22",
    documentation: {
      summary: "Sanad is a humanitarian accessibility platform designed to bridge the gap between people with disabilities (Recipients) and volunteers. Our mission is to provide immediate, reliable help for daily tasks through a real-time, AI-powered matching system. We envision a world where assistance is just a voice command away, leveraging AI to create seamless human-to-human connections.",
      techStack: ["Flutter", "Dart", "Firebase", "Google Gemini API"],
      features: [
        "Smart Matching System: Proximity-based algorithm connecting users with nearby volunteers based on specific needs.",
        "AI Voice Interface: Hands-free request system using Gemini API for natural language understanding.",
        "Dual-Role Interface: Seamlessly switch between Volunteer and Recipient modes with verified profiles.",
        "Emergency Protocol: One-tap SOS feature for critical assistance with high-priority matching."
      ],
      architecture: "Built using Clean Architecture principles in Flutter for maximum scalability and maintainability. The technical ecosystem utilizes Firebase for real-time data synchronization and secure authentication. Communication is protected via encrypted channels and Row-Level Security (RLS) to ensure absolute user privacy. The AI layer integrates Google Gemini API to process voice commands and automate the service workflow.",
      codeSnippet: `// AI Matching Logic Snippet
class MatchingEngine {
  Future<Volunteer?> findOptimalMatch(Recipient recipient, List<Volunteer> volunteers) async {
    final intent = await GeminiAPI.processVoiceRequest(recipient.audioRequest);
    
    return volunteers
      .where((v) => v.isAvailable && v.skills.contains(intent.category))
      .map((v) => {
        'volunteer': v,
        'score': calculateScore(recipient.location, v.location, v.rating)
      })
      .orderBy('score')
      .first?.volunteer;
  }
}`
    }
  },
  {
    id: "hardware-alu",
    title: "Hardware ALU",
    description: "Digital logic design project implementing a 16-bit Arithmetic Logic Unit with optimized gate performance.",
    tags: ["Hardware", "VHDL", "Digital Logic"],
    icon: Cpu,
    color: "border-gray-500/50",
    link: "https://github.com/TAHERWAEL22",
    github: "https://github.com/TAHERWAEL22",
  },
];
