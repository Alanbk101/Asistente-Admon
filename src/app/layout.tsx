import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Asistente Administrativo",
  description: "Tu asistente inteligente para la gestión de tu negocio.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${outfit.variable} antialiased bg-gray-50/50 flex min-h-screen relative overflow-hidden`}>
        {/* Decorative Background Blobs */}
        <div className="fixed top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-purple-200/30 blur-[100px] -z-10" />
        <div className="fixed bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-pink-200/30 blur-[100px] -z-10" />

        <Sidebar />

        <main className="flex-1 ml-0 md:ml-64 p-4 md:p-8 transition-all duration-300">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}
