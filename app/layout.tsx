import type { Metadata } from "next";
import StoreProvider from "@/app/providers/StoreProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zorvyn Finance Dashboard",
  description:
    "Track and understand your financial activity with a clean, interactive dashboard.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="dark">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
