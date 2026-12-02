import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingAiHelper } from "@/components/layout/FloatingAiHelper";
import { BotpressWebchat } from "@/components/layout/BotpressWebchat";
import "./globals.css";

/**
 * Arabic UI font. Swap for `Cairo` by changing the import + call below —
 * the CSS variable name (`--font-arabic`) is what the design tokens consume.
 */
const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "FixIt Aswan — مين يصلحها؟ | صيانة الأجهزة في أسوان",
    template: "%s | FixIt Aswan",
  },
  description:
    "المنصة الأولى المعتمدة للصيانة في أسوان: اطلب فني معتمد لتصليح الهواتف، اللابتوب، الثلاجات، الغسالات والتكييفات بأسعار استرشادية شفافة وضمان معتمد.",
  applicationName: "FixIt Aswan",
};

export const viewport: Viewport = {
  themeColor: "#0b2545",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" className={arabic.variable}>
      <body className="flex min-h-dvh flex-col">
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingAiHelper />
        {/* Botpress agent — enabled via NEXT_PUBLIC_BOTPRESS_* env vars */}
        <BotpressWebchat />
      </body>
    </html>
  );
}
