import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import WhatsAppButton from "@/components/WhatsAppButton";
import ChatAssistant from "@/components/ChatAssistant";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Taher Wael | AI Engineer & Cybersecurity Specialist",
  description: "Engineering the Future of AI & Security. Portfolio of Taher Wael, featuring projects in AI, Front-end development, and Cybersecurity.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={cn(inter.className, "min-h-screen antialiased cyber-grid")}>
        {children}
        <WhatsAppButton />
        <ChatAssistant />
      </body>
    </html>
  );
}
