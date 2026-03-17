import type { Metadata, Viewport } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import { SelectionProvider } from "@/context/SelectionContext";
import { PaymentProvider } from "@/context/PaymentContext";
import { AnalysisProvider } from "@/context/AnalysisContext";

const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto",
});

export const metadata: Metadata = {
  title: "MBTI Chemistry Master",
  description: "Find your MBTI compatibility score! Pick two MBTI types and discover your S+~F chemistry grade.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#0A0A0F",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className={notoSansKr.variable}>
      <body className="bg-black text-white antialiased">
        <SelectionProvider>
          <AnalysisProvider>
            <PaymentProvider>
              <main className="mx-auto max-w-[430px] min-h-dvh relative overflow-x-hidden">
                {children}
              </main>
            </PaymentProvider>
          </AnalysisProvider>
        </SelectionProvider>
      </body>
    </html>
  );
}
