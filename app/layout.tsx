import type { Metadata } from "next";
import "./globals.css";
import AmbientAudio from "@/components/AmbientAudio";

// SEO metadata — title and description target "frontend developer portfolio"
export const metadata: Metadata = {
  title: "Adam Wolcott Smith — Frontend Developer",
  description:
    "Frontend developer portfolio of Adam Wolcott Smith. React, TypeScript, Next.js. Based in the US.",
  metadataBase: new URL("https://wolcott.dev"),
  openGraph: {
    title: "Adam Wolcott Smith — Frontend Developer",
    description: "Frontend developer portfolio. React, TypeScript, Next.js.",
    url: "https://wolcott.dev",
    siteName: "wolcott.dev",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {/*
         * AmbientAudio lives here (root layout) so the audio state
         * persists across page navigations — it won't reset when
         * the user moves between sections.
         */}
        <AmbientAudio />
        {children}
      </body>
    </html>
  );
}
