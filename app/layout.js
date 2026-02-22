import { DM_Serif_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-sans",
});

export const metadata = {
  title: "Namuunaa",
  description: "CS. Business. Fashion. Somewhere in between.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${dmSerif.variable} ${dmSans.variable} bg-[#f8f7f4] text-[#0e0e0e] font-sans antialiased`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}