import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.scss";
import Header from "./components/Header/Header";
import BookingProvider from "./components/Booking/BookingProvider/BookingProvider";


const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "Cala Mira | Luxury Residences",
  description: "Architectural residences in the world's most beautiful locations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.variable} suppressHydrationWarning>
        <BookingProvider>
          <Header />
          {children}
        </BookingProvider>
      </body>
    </html>
  );
}
