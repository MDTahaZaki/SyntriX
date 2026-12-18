import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeToggle";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StarBackground } from "@/components/ui/StarBackground";
import { MouseGlow } from "@/components/ui/MouseGlow";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SYNTRIX | National-Level 24-Hour Hackathon 2027",
  description:
    "Secure. Automate. Innovate. A 24-hour national-level hackathon uniting 40 elite teams across Cybersecurity & Blockchain and Agentic AI on 1–2 April 2027.",
  icons: {
    icon: "/favicon-circle.png?v=3",
    shortcut: "/favicon-circle.png?v=3",
    apple: "/favicon-circle.png?v=3",
  },
};

const THEME_INIT_SCRIPT = `
(function () {
  try {
    var stored = window.localStorage.getItem("syntrix-theme");
    var root = document.documentElement;
    if (stored === "light") {
      root.classList.remove("dark");
    } else {
      root.classList.add("dark");
    }
  } catch (e) {
    document.documentElement.classList.add("dark");
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakartaSans.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="relative min-h-screen flex flex-col antialiased selection:bg-white/20">
        <ThemeProvider>
          <MouseGlow />
          <StarBackground />
          <Navbar />
          <main className="relative z-10 flex-1">{children}</main>
          <div className="relative z-10">
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
