import type { Metadata } from "next";
import type { ReactNode } from "react";
import NavBar from "./components/NavBar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Маршрутизация и навигация в Next.js",
  description:
    "Практическая работа: App Router, Link, динамические сегменты, layouts и templates",
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="ru">
      <body>
        <NavBar />
        <main style={{ padding: "24px" }}>{children}</main>
      </body>
    </html>
  );
}
