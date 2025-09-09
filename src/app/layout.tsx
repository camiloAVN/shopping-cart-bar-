import type { Metadata } from "next";

import "./globals.css";
import { geistMono, geistSans } from "@/config/fonts";


export const metadata: Metadata = {
  title: "Agents shop",
  description: "a shop for ai agents",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gradient-to-br from-purple-900 via-indigo-900 to-black`}
      >
          {children}
      </body>
    </html>
  );
}
