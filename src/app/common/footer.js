"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
// Icons
import { FaFacebookF } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { FaMapMarkerAlt } from "react-icons/fa";
import { BsFillTelephoneOutboundFill } from "react-icons/bs";
import { FaLinkedinIn } from "react-icons/fa";
import { IoIosMail } from "react-icons/io";
// Images
import MainLogo from "../assests/mainlogo.webp";
import instagram from "../assests/instagram.webp";
import facebook from "../assests/facebook.webp";
import linkedin from "../assests/linkedin.webp";
const footer = () => {
  return (
    <>
      <footer className="space mobile-spacing-add tablet-spacing-add">
        <div className="container">
          <div className="row">
            <div className="col-sm-3 col-lg-3 col-md-12  logo mobile-spacing-remove">
              <Link href="/">
                <Image
                  src={MainLogo}
                  alt="MainLogo"
                  title="MainLogo"
                  className="img-fluid"
                  unoptimized
                />
              </Link>
              <p className="textdesc">
                LifeUP helps busy parents reclaim their energy and confidence
                through simple, sustainable habits that actually fit their real
                lives.
              </p>
              <div className="icon-grp">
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
                <Link
                  href="https://www.facebook.com/lifeuphealthcoaching"
                  target="_blank"
                >
                  <Image src={facebook} alt="facebook" title="facebook"></Image>
                </Link>
                <Link
                  href="https://www.linkedin.com/in/derek-opperman/"
                  target="_blank"
                >
                  <Image src={linkedin} alt="linkedin" title="linkedin"></Image>
                </Link>
              </div>
            </div>
            <div className="col-sm-4 col-lg-4 col-md-5 ContactDetails mobile-spacing-remove">
              <h3>Contact Details</h3>
              <hr></hr>
              <div className="icon-list map">
                <span>
                  <FaMapMarkerAlt />
                </span>
                <Link
                  href="https://maps.app.goo.gl/ENbtPVWjVYWmMPKC8"
                  target="_blank"
                >
                  832 North La Brea Ave, Los Angeles CA 90038
                </Link>
              </div>
              <div className="icon-list phone">
                <span>
                  <BsFillTelephoneOutboundFill />
                </span>
                <Link href="tel:(310) 683-3374">(310) 683-3374</Link>
              </div>
              <div className="icon-list mail">
                <span>
                  <IoIosMail />
                </span>
                <span>
                  <Link href="mailto:derek@lifeuphealthcoaching.com">
                    derek@lifeuphealthcoaching.com
                  </Link>
                  <Link href="mailto:contact@lifeuphealthcoaching.com">
                    contact@lifeuphealthcoaching.com
                  </Link>
                </span>
              </div>
            </div>
            <div className="col-sm-2 col-lg-2 col-md-3 importantLinks mobile-spacing-remove">
              <h3>Important Links</h3>
              <hr></hr>
              <ul>
                <Link href="/">
                  <li>Home</li>
                </Link>
                <Link href="/about-us">
                  {" "}
                  <li>About</li>
                </Link>
                <Link href="/services">
                  <li>Services</li>
                </Link>
                <Link href="/shop">
                  <li>Shop</li>
                </Link>
                <Link href="/contact-us">
                  <li>Contact Us</li>
                </Link>
              </ul>
            </div>
            <div className="col-sm-3 col-lg-3 col-md-4 consultation mobile-spacing-remove">
              <h3>Consultation</h3>
              <hr></hr>
              <Link
                className="common-btn yellowBtn"
                href="https://calendly.com/lifeup-health/20min?back=1&month=2025-10"
                target="_blank"
              >
                <button>Book An Appointment</button>
              </Link>
              <p className="textdesc">
                Contact us now for a quote about consultation
              </p>
            </div>
          </div>
          <div className="row copyright">
            <p>© LifeUP Health Coaching. | Terms of Use | Privacy Policy</p>
          </div>
          <div className="row footer-bottom">
            <p className="textdesc">
              I help parents and busy professionals reclaim their energy—not
              just physically, but emotionally too. Because when you feel
              better, everything in your life lights up: your parenting, your
              patience, your purpose, your performance.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default footer;
