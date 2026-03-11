"use client";

import { usePathname } from "next/navigation";
import { Raleway, Rubik } from "next/font/google";
import Script from "next/script";
import Head from "next/head";

import "bootstrap/dist/css/bootstrap.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Header from "./common/header";
import Footer from "./common/footer";
import "./globals.css";

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  display: "swap",
});

const rubik = Rubik({
  variable: "--font-rubik",
  subsets: ["latin"],
  display: "swap",
});

export default function RootLayout({ children }) {
  const pathname = usePathname();

  const getBodyId = () => {
    if (pathname === "/") return "home-page";
    return pathname.slice(1).replace(/\//g, "-") + "-page";
  };

  return (
    <html lang="en" className={`${raleway.variable} ${rubik.variable}`}>
      <Head>
        {/* ✅ Google Site Verification */}
        <meta
          name="google-site-verification"
          content="lUi1RCtE-3r-pQ3bVGD1lH8Xy7TEqD37YZRNgQze4cE"
        />
      </Head>

      <body id={getBodyId()}>
        {/* ✅ Google Analytics Script */}
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-JZ0YG9930H"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-JZ0YG9930H');
          `}
        </Script>

        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
