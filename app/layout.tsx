import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jassy — Backend architect & co-founder",
  description: "Mohammed Jaseem — Director of Technology, backend architect, and co-founder of Bizforz. Custom software shaped around real business operations.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
