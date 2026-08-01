import type { Metadata } from "next";
import { Open_Sans, Yellowtail } from "next/font/google";
import "./globals.css";

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

const yellowtail = Yellowtail({
  weight: "400",
  variable: "--font-yellowtail",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "A Letter For You",
  description: "Open me!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${openSans.variable} ${yellowtail.variable} h-full antialiased`}
    >
      <body className={`${openSans.className} min-h-full flex flex-col bg-[#f1f0ee]`}>
        {children}
      </body>
    </html>
  );
}
