"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaFacebookF } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FiMapPin } from "react-icons/fi";
import { IoMdArrowDropdown } from "react-icons/io";
import instagram from "../assests/instagram.webp";
import facebook from "../assests/facebook.webp";
// CSS
import "./style.css";

// Images
import MainLogo from "../assests/mainlogo.webp";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={isScrolled ? "header scrolled" : "header"}>
      {/* Top Header */}
      {/* <div className="top-header">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-8">
              <Link href="/">
                <Image
                  src={MainLogo}
                  alt="Main Logo"
                  title="Main Logo"
                  className="img-fluid"
                  unoptimized
                />
              </Link>
            </div>

            <div className="col-md-3 right">
              <div className="Address">
                <div className="links d-flex">
                  <div className="icon me-2">
                    <FiMapPin />
                  </div>
                  <div className="info">
                    <Link
                      href="https://maps.app.goo.gl/C74ZGszzbme7hTyY6"
                      target="_blank"
                    >
                      Los Angeles CA
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-1 right">
              <div className="all-icons">
                <div className="icon-grp">
                  <Link
                    href="https://www.facebook.com/lifeuphealthcoaching"
                    target="_blank"
                  >
                    <Image
                      src={facebook}
                      alt="facebook"
                      title="facebook"
                    ></Image>
                  </Link>
                  <Link
                    href="https://www.instagram.com/_life_up_/"
                    target="_blank"
                  >
                    <Image
                      src={instagram}
                      alt="instagram"
                      title="instagram"
                    ></Image>
                  </Link>
                  {/* <Link
                    href="https://www.linkedin.com/in/derek-opperman/"
                    target="_blank"
                  >
                    <div className="icon">
                      <FaLinkedinIn />
                    </div>
                  </Link> 
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> */}

      {/* Bottom Header */}
      <div className="bottom-header">
        <div className="bottom-header-inner space">
          {/* Desktop */}
          <div className="container display-none-mobile bottom-header-inner-menu">
            <div className="row align-items-center">
              <div className="col-lg-2 col-md-10 col-sm-10 col-10 p-0 logo-mobile">
                <Link href="/">
                  <Image
                    src={MainLogo}
                    alt="Main Logo"
                    title="Main Logo"
                    className="img-fluid"
                    unoptimized
                  />
                </Link>
                <Link
                  className="common-btn blackBtn display-none-desktop"
                  href="/parents-ask-derek"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <button>Parents Ask Derek</button>
                </Link>
              </div>

              <div className="col-lg-7 col-md-2 col-sm-2 col-2 p-0 tablet-hamburger">
                <div className="menu-desktop">
                  <ul className="menu-list">
                    <li>
                      <Link href="/">HOME</Link>
                    </li>
                    <li>
                      <Link href="/about-us">ABOUT</Link>
                    </li>
                    <li
                      className="has-dropdown"
                      onMouseEnter={() => setIsServicesDropdownOpen(true)}
                      onMouseLeave={() => setIsServicesDropdownOpen(false)}
                    >
                      <Link href="/services">
                        SERVICES <IoMdArrowDropdown />
                      </Link>
                      {isServicesDropdownOpen && (
                        <ul className="dropdown-menu">
                          <li>
                            <Link href="/services/mini-course">
                              $3 Mini Course
                            </Link>
                          </li>
                          <li>
                            <Link href="/services/private-coaching">
                              Private Coaching
                            </Link>
                          </li>
                          <li>
                            <Link href="/services/premium-course">
                              Premium Course
                            </Link>
                          </li>
                        </ul>
                      )}
                    </li>
                    <li>
                      <Link href="https://lifeuphealthcoaching.com/blogs/">
                        BLOGS
                      </Link>
                    </li>
                    <li>
                      <Link href="/shop">SHOP</Link>
                    </li>
                    <li>
                      <Link href="/contact-us">CONTACT US</Link>
                    </li>
                  </ul>
                </div>
                <div className="menu-mobile-icon">
                  <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="hamburger"
                  >
                    ☰
                  </button>
                </div>
              </div>
              <div className="col-lg-3  p-0">
                <div className="right-side text-end">
                  <Link
                    className="common-btn blackBtn"
                    href="/parents-ask-derek"
                  >
                    <button>Parents Ask Derek</button>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile + Tablet */}
          <div className="container display-none-desktop">
            <div className="row">
              <div className="col-4">
                <Link href="/">
                  <Image
                    src={MainLogo}
                    alt="Main Logo"
                    title="Main Logo"
                    className="img-fluid"
                    unoptimized
                  />
                </Link>
              </div>
              <div className="col-8 text-end">
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="hamburger"
                >
                  ☰
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-menu ${isMobileMenuOpen ? "open" : ""}`}>
          <ul className="mobile-menu-list">
            <li>
              <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>
                Home
              </Link>
            </li>
            <li>
              <Link href="/about-us" onClick={() => setIsMobileMenuOpen(false)}>
                ABOUT
              </Link>
            </li>
            <li>
              <div className="mobile-dropdown-toggle services-link">
                <Link
                  href="/services"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  SERVICES
                </Link>
                <span
                  className="dropdown-arrow"
                  onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                >
                  {isMobileServicesOpen ? "▲" : "▼"}
                </span>
              </div>

              {isMobileServicesOpen && (
                <ul className="mobile-submenu">
                  <li>
                    <Link
                      href="/services/mini-course"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      $3 Mini Course
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/services/private-coaching"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Private Coaching
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/services/premium-course"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Premium Course
                    </Link>
                  </li>
                </ul>
              )}
            </li>
            <li>
              <Link
                href="https://lifeuphealthcoaching.com/blogs/"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                BLOGS
              </Link>
            </li>
            <li>
              <Link href="/shop" onClick={() => setIsMobileMenuOpen(false)}>
                SHOP
              </Link>
            </li>
            <li>
              <Link
                href="/contact-us"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                CONTACT US
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
};

export default Header;
