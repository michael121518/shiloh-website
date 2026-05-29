import React from "react";
import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shiloh Digital Private Limited | Premium IT Solutions & Software Development",
  description: "Shiloh Digital Private Limited delivers world-class custom IT projects, web application development, business automation solutions, and enterprise software designed for high growth.",
  keywords: "IT Services, Software Development, Web Applications, API Integrations, Business Automation, SaaS, Cloud Backend, Shiloh Digital",
  authors: [{ name: "Shiloh Digital Private Limited" }],
  openGraph: {
    type: "website",
    title: "Shiloh Digital Private Limited | Enterprise IT Solutions",
    description: "Transforming businesses through smart, scalable digital solutions. Discover our custom software development, cloud systems, and business automation.",
    url: "https://shilohdigital.com",
    siteName: "Shiloh Digital",
  },
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body>{children}</body>
    </html>
  );
}
