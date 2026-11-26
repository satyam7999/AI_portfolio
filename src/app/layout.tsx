import type { Metadata } from "next";
import localFont from "next/font/local";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const displayFont = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-display",
  display: "swap",
  weight: "100 900",
});

const bodyFont = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-body",
  display: "swap",
  weight: "100 900",
});

const monoFont = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-mono",
  display: "swap",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Satyam Saxena — AI Engineer & Next.js Developer",
  description:
    "AI Engineer | React.js & Next.js Developer | Oracle AI/Cloud Certified (4x, 2025) | YouTube AI Creator | Freelancer",
  keywords: [
    "Satyam Saxena",
    "AI Engineer",
    "Next.js Developer",
    "React Developer",
    "Oracle Certified",
    "Portfolio",
  ],
  authors: [{ name: "Satyam Saxena" }],
  creator: "Satyam Saxena",
  metadataBase: new URL("https://satyamsaxena.vercel.app"),
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://satyamsaxena.vercel.app",
    siteName: "Satyam Saxena",
    title: "Satyam Saxena — AI Engineer & Next.js Developer",
    description:
      "AI Engineer | React.js & Next.js Developer | Oracle AI/Cloud Certified (4x, 2025) | YouTube AI Creator | Freelancer",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Satyam Saxena — AI Engineer & Next.js Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Satyam Saxena — AI Engineer & Next.js Developer",
    description:
      "AI Engineer | React.js & Next.js Developer | Oracle AI/Cloud Certified (4x, 2025)",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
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
      suppressHydrationWarning
      className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Satyam Saxena",
              url: "https://satyamsaxena.vercel.app",
              email: "satyamsaxena737@gmail.com",
              jobTitle: "AI Engineer & Next.js Developer",
              sameAs: [
                "https://www.linkedin.com/in/satyam-saxena-b8289a21b/",
              ],
              address: {
                "@type": "PostalAddress",
                addressLocality: "Gwalior",
                addressRegion: "Madhya Pradesh",
                addressCountry: "IN",
              },
            }),
          }}
        />
      </head>
      <body className="font-body antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
