import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: "Rhenzel Bautista — Developer Portfolio",
    template: "%s | Rhenzel Bautista"
  },
  description:
    "A personal portfolio showcasing selected software projects, skills, and work in progress.",
  openGraph: {
    title: "Rhenzel Bautista — Developer Portfolio",
    description: "Selected projects, skills, and ways to connect.",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Rhenzel Bautista — Developer Portfolio",
    description: "Selected projects, skills, and ways to connect."
  },
  icons: { icon: "/favicon.svg" }
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
