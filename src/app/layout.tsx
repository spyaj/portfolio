import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.pramodjoshi.com.np"),
  title: {
    default: "Pramod Joshi | Customer Support, IT Support & Web Developer",
    template: "%s | Pramod Joshi",
  },
  description:
    "Pramod Joshi is a customer-focused technology professional in Bharatpur, Nepal, with experience in customer support, IT troubleshooting, web development, Python, and Django.",
  applicationName: "Pramod Joshi Portfolio",
  category: "professional portfolio",
  manifest: "/manifest.webmanifest",
  referrer: "strict-origin-when-cross-origin",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Pramod Joshi",
    "portfolio",
    "customer support agent",
    "customer experience",
    "IT support",
    "technical support",
    "web developer Nepal",
    "Python Django developer",
    "Bharatpur Nepal",
    "React",
    "JavaScript",
    "Linux support",
    "Pramod Joshi resume",
  ],
  authors: [{ name: "Pramod Joshi" }],
  creator: "Pramod Joshi",
  openGraph: {
    type: "profile",
    url: "/",
    images: [
      {
        url: "/profile.webp",
        width: 800,
        height: 800,
        alt: "Pramod Joshi, customer experience and web development professional in Bharatpur, Nepal",
      },
    ],
    title: "Pramod Joshi | Customer Support, IT Support & Web Developer",
    description:
      "Explore Pramod Joshi’s customer support, IT support, and web development experience, projects, certifications, and resume.",
    siteName: "Pramod Joshi Portfolio",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/profile.webp"],
    title: "Pramod Joshi | Customer Support, IT Support & Web Developer",
    description:
      "Customer experience, technical support, web development projects, and certifications from Pramod Joshi in Nepal.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
