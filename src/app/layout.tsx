import type { Metadata } from "next";
import "./globals.css";
import NotifierContainer from "@/components/notifier";
import { ConnectionListener } from "./fragments";

export const metadata: Metadata = {
  title: "Power Jet",
  description: "A modern website for Power Jet car batteries.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={` antialiased`}>
        <NotifierContainer />
        <ConnectionListener />
        {children}
      </body>
    </html>
  );
}
