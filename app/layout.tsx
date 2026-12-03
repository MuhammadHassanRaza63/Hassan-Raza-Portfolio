import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Manrope } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Muhammad Hassan Raza | Data Scientist & AI/ML Engineer",
  description:
    "Portfolio of Muhammad Hassan Raza, a Data Scientist and AI/ML Engineer in Lahore building ML models, Generative AI apps, chatbots and data pipelines.",
  openGraph: {
    title: "Muhammad Hassan Raza | Data Scientist & AI/ML Engineer",
    description: "ML models, Generative AI apps, chatbots and data pipelines.",
    url: "https://hassan-raza-portfolio-sigma.vercel.app",
    images: ["/profile.jpg"],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#070b1c",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
