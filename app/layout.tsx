import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Meem Morshed — Portfolio",
  description: "Software Engineer · Toronto",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-dvh overflow-hidden antialiased">
      <body className="h-dvh overflow-hidden bg-white" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
