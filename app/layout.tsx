import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const serif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Muhammad Hassan Raza | Data Scientist & AI/ML Engineer",
  description:
    "AI/ML Engineer and Data Science graduate building Machine Learning, Deep Learning and Generative AI solutions, data pipelines, chatbots and intelligent web applications.",
  openGraph: {
    title: "Muhammad Hassan Raza | Data Scientist & AI/ML Engineer",
    description: "Machine Learning, Generative AI, data pipelines and intelligent web applications.",
    url: "https://hassan-raza-portfolio-sigma.vercel.app",
    images: ["/profile.jpg"],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#04050d",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
