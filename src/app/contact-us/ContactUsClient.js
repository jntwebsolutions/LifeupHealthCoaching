"use client";
import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import emailjs from "emailjs-com";
import ReCAPTCHA from "react-google-recaptcha";
import { LuPhoneCall } from "react-icons/lu";
import { FiMail } from "react-icons/fi";
import { FiMapPin } from "react-icons/fi";
import contactForm from "../assests/contact-form.webp";
import "./style.css";
const page = () => {
  const form = useRef();
  const [captchaVerified, setCaptchaVerified] = useState(false);

  // ✅ reCAPTCHA verify handler
  const handleCaptchaChange = (value) => {
    if (value) {
      setCaptchaVerified(true);
    }
  };

  // ✅ Send Email function
  const sendEmail = (e) => {
    e.preventDefault();

    if (!captchaVerified) {
      console.log("⚠️ Please verify the reCAPTCHA before submitting.");
      return;
    }

    emailjs
      .sendForm(
        "service_d9v7rbl", // 🟩 Your EmailJS Service ID
        "template_gymfwwe", // 🟩 Your EmailJS Template ID
        form.current,
        "NdokD5IeTYn3paW4K", // 🟩 Your EmailJS Public Key
      )
      .then(
        (result) => {
          console.log("✅ Email sent:", result.text);
          e.target.reset();
          setCaptchaVerified(false);
        },
        (error) => {
          console.error("❌ Error:", error.text);
        },
      );
  };

  return (
    <>
      <div id="contact-us" className="page-top-spacing">
        {/* BANNER */}
        <div id="page-banner" className="space bgimg">
          <div className="container">
            <div className="row">
              <h1 className="main-head">Contact Us</h1>
              <ul>
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>/</li>
                <li>
                  <Link href="/contact-us">Contact Us</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        {/* ALL CONTACTS */}
        <div id="all-links">
          <div className="container">
            <div className="row">
              <div className="col-lg-4 col-md-12 mobile-spacing-remove">
                <div className="icon-list">
                  <div className="icon">
                    <FiMail />
                  </div>
                  <div className="text">
                    <h4>Mail us :</h4>
                    <Link href="mailto:contact@lifeuphealthcoaching.com">
                      contact@lifeuphealthcoaching.com
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-12 mobile-spacing-remove">
                <div className="icon-list">
                  <div className="icon">
                    <LuPhoneCall />
                  </div>
                  <div className="text">
                    <h4>Call us :</h4>
                    <Link href="tel:(310) 683-3374">(310) 683-3374</Link>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-12 mobile-spacing-remove">
                <div className="icon-list">
                  <div className="icon">
                    <FiMapPin />
                  </div>
                  <div className="text">
                    <h4>Address :</h4>
                    <Link
                      href="https://maps.app.goo.gl/UJwmp5LMnaSzbLnK9"
                      target="_blank"
                    >
                      Los Angeles CA
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* CONTACT FORM */}
        <div
          id="contact-form"
          className="mobile-spacing-add tablet-spacing-add"
        >
          <div className="container">
            <div className="row">
              <div className="col-md-6 left mobile-spacing-remove">
                <Image
                  src={contactForm}
                  alt="contact-Form"
                  title="contact-Form"
                  className="img-fluid Reclaim1"
                  unoptimized
                />
              </div>

              <div className="col-md-6 right mobile-spacing-remove">
                <h2 className="main-head">Get In Touch With Us</h2>

                {/* ✅ EmailJS Form */}
                <form ref={form} onSubmit={sendEmail}>
                  <div className="flex">
                    <input
                      type="text"
                      name="user_name"
                      placeholder="Full Name"
                      required
                    />
                    <input
                      type="email"
                      name="user_email"
                      placeholder="Email"
                      required
                    />
                  </div>

                  <input
                    type="tel"
                    name="user_phone"
                    placeholder="Phone No."
                    required
                  />
                  <textarea
                    name="message"
                    placeholder="Enter a message"
                    required
                  ></textarea>

                  {/* ✅ Google reCAPTCHA */}
                  <ReCAPTCHA
                    sitekey="6LcjEfsrAAAAAGsl2ID0Cgy_LrZtTsnAo24RB3eC" // 🟩 Replace with your Google reCAPTCHA site key
                    onChange={handleCaptchaChange}
                  />

                  <button type="submit" className="common-btn blackBtn">
                    Book An Appointment
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
        {/* MAP */}
        <div id="map" className="space mobile-spacing-add">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3304.348391926016!2d-118.34637272544737!3d34.086214415937775!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2bf2af9747f55%3A0x997ddf9847af918f!2s832%20N%20La%20Brea%20Ave%2C%20Los%20Angeles%2C%20CA%2090038%2C%20USA!5e0!3m2!1sen!2sin!4v1753256699132!5m2!1sen!2sin"
            height="450"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </>
  );
};

export default page;
