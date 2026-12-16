import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "TecnoShop",
  description: "Tienda de tecnologia",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en" >
      <body>{children}</body>
    </html>
  );
}
