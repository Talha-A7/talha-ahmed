import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "700", "800"],
});
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Talha Ahmed · Full Stack Developer",
  description:
    "Talha Ahmed is a Full Stack Developer in Lahore building production web and mobile apps with Next.js, React Native, Supabase, Firebase and AI APIs.",
  openGraph: {
    title: "Talha Ahmed · Full Stack Developer",
    description: "Web + mobile apps. AI inside. Shipped to production.",
    images: ["/talha-portrait.png"],
  },
};

export const viewport: Viewport = { themeColor: "#09090b" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} ${jetbrains.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col font-sans">
        <noscript>
          <style>{`.site-loader{display:none!important}.intro{opacity:1!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
