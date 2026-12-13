import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import WhatsAppButton from "@/components/WhatsAppButton";
import ChatAssistant from "@/components/ChatAssistant";
import AmbientBackground from "@/components/AmbientBackground";
import CustomCursor from "@/components/CustomCursor";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Taher Wael | AI & Front-end Developer, Security Testing",
  description: "Portfolio of Taher Wael: AI, front-end and mobile projects, with security testing work.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={cn(inter.className, "min-h-screen antialiased")}>
        <AmbientBackground />
        {children}
        <WhatsAppButton />
        <ChatAssistant />
        <CustomCursor />
      </body>
    </html>
  );
}
