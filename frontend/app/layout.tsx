import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stock Simulator",
  description: "株式投資を学べるシミュレーター",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="[color-scheme:dark] bg-black text-white [font-family:Arial,'Noto_Sans_JP','Yu_Gothic',sans-serif]">
        {children}
      </body>
    </html>
  );
}
