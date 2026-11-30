import "./globals.css";
import { Manrope } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";

const manrope = Manrope({
  subsets: ["latin"],
});

const BASE_URL = "https://blog.gabrielnathanael.com";

export const metadata = {
  metadataBase: new URL(BASE_URL),
  title: "BinaryStories — Writing by Gabriel Nathanael",
  description:
    "Articles and notes on software engineering, web development, and building digital products by Gabriel Nathanael Purba.",
  alternates: { canonical: BASE_URL },
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: "/favicon.ico" }, { url: "/icon.png", type: "image/png" }],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={manrope.className}>
      <body className="bg-gray-50 min-h-screen">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
