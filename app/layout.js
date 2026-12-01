import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata = {
  title: "Happy Birthday, My Love | A Surprise For You",
  description:
    "A personalized digital love letter and interactive birthday celebration crafted just for you.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#100D13",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#100D13] text-[#F9F4F0] font-sans antialiased selection:bg-[#D8B779]/30 selection:text-[#F9F4F0] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
