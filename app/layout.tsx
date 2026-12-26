import type { Metadata } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import { MotionProvider } from "@/components/animations/MotionProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "JHANVERSE — Niranjhan's Digital Universe",
  description:
    "An immersive personal portfolio and interactive 3D digital workspace for Niranjhan — B.Tech Artificial Intelligence & Data Science student.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="bg-void text-ink-primary font-sans antialiased ambient-studio-bg">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
