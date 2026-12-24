import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Xphere | Interactive installations for events in the UAE",
  description:
    "Explore interactive installations for exhibition stands and product launches in the UAE. Discuss your event with Xphere.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
