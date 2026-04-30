import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Premium Auth App",
  description: "Next.js + Prisma PostgreSQL Authentication",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <main className="main-wrapper">
          {children}
        </main>
      </body>
    </html>
  );
}
