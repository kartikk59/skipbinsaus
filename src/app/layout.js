import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata = {
  title: {
    default: "Express Skip Bins Melbourne | Fast, Affordable Skip Bin Hire",
    template: "%s | Express Skip Bins",
  },
  description:
    "Skip Bin Hire | Waste Removal | Rubbish Removal | Hire a Skip | Skip Bin Rental across Melbourne. Same-day delivery, transparent pricing and eco-friendly disposal.",
  keywords: [
    "skip bins Melbourne",
    "skip bin hire",
    "rubbish removal",
    "waste removal",
    "book a bin",
  ],
  verification: {
    google: "4TEAe2w8-I3Se8wqqtJxsrCGkvmFLtqLsHIScU2RQZU",
  },
};



export const viewport = {
  themeColor: "#0a3a2b",
};



export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${plusJakarta.variable} antialiased`}>{children}</body>
    </html>
  );
}
