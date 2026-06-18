import type { Metadata } from "next";
import "../../design-tokens/tokens.css";
import "./globals.css";
import { PwaRegistration } from "./pwa-registration";

export const metadata: Metadata = {
  title: "RICHIMO Product UI",
  description: "RICHIMO design-system foundation and prototype",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body>
        {children}
        <PwaRegistration />
      </body>
    </html>
  );
}
