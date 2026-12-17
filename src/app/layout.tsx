import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const title = "Deepak Chouhan — Senior React Native Developer";
const description =
  "Senior React Native developer with 6+ years building production iOS and Android apps, including products with 100K+ downloads across multiple countries.";

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-three-beta-79.vercel.app"),
  title,
  description,
  openGraph: {
    title,
    description,
    url: "https://portfolio-three-beta-79.vercel.app",
    siteName: "Deepak Chouhan",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className={`${inter.variable} ${poppins.variable} min-h-screen bg-ink text-cream flex flex-col antialiased`}>
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
