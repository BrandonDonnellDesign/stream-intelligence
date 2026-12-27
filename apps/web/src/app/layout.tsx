import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Stream Intelligence",
  description: "Live-stream discovery and analytics across YouTube, Twitch, and Kick.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
