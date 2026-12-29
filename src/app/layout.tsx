import type { Metadata } from "next";
import "./globals.css";
import { Archivo } from "next/font/google";
import { ThemeProvider } from "@/components/providers/theme";
import { SITE_URL } from "@/data/site";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

export const metadata: Metadata = {
  verification: {
    google: "gMKOqq5s2pMSRsfnK_WPIIhayEpTbHOXETG9MOum-FY",
  },
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Firyal Muhammad Azka | Junior Web Developer",
    template: "%s | Firyal Muhammad Azka",
  },
  description:
    "Portfolio of Firyal Muhammad Azka, a junior fullstack web developer building clean, practical, and maintainable web applications.",
  keywords: [
    "Firyal Muhammad Azka",
    "Firyal Dev",
    "Fullstack Web Developer",
    "Junior Web Developer",
    "Next.js Developer",
    "React Developer",
    "Laravel Developer",
    "Portfolio",
  ],
  authors: [{ name: "Firyal Muhammad Azka" }],
  creator: "Firyal Muhammad Azka",
  publisher: "Firyal Muhammad Azka",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Firyal Muhammad Azka | Fullstack Web Developer",
    description:
      "Junior fullstack web developer focused on responsive interfaces, backend logic, APIs, and maintainable web applications.",
    url: "/",
    siteName: "firyal.dev",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Firyal Muhammad Azka | Fullstack Web Developer",
    description:
      "Portfolio of Firyal Muhammad Azka, a junior fullstack web developer.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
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
      className={`${archivo.variable} antialiased`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
