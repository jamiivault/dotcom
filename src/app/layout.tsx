import type { Metadata } from "next";
import { Public_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WaitlistModal from "@/components/WaitlistModal";
import { WaitlistProvider } from "@/context/WaitlistContext";

const publicSans = Public_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jamii Vault — Preserve Your Family's Story",
  description:
    "Jamii Vault helps families across Africa and the diaspora capture, preserve, and share the life stories of their elders before those stories are lost forever.",
  openGraph: {
    title: "Jamii Vault — Preserve Your Family's Story",
    description:
      "Capture and preserve the life stories of your elders before they are lost forever.",
    siteName: "Jamii Vault",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={publicSans.variable}>
      <body>
        <WaitlistProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <WaitlistModal />
        </WaitlistProvider>
      </body>
    </html>
  );
}
