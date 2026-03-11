"use client";
import React from "react";
import Image from "next/image";
import StartNowImg from "../assests/start-now-img.webp";
import AllService from "../common/allservice";
import Podcast from "../common/podcast";
import Reclaim1 from "../assests/Reclaim1.webp";
import Reclaim2 from "../assests/Reclaim2.webp";

import "./style.css";
import Link from "next/link";
const page = () => {
  return (
    <>
      <div id="service-page" className="page-top-spacing">
        {/* BANNER */}
        <div id="page-banner" className="space bgimg">
          <div className="container">
            <div className="row">
              <h1 className="main-head">Services</h1>
              <ul>
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>/</li>
                <li>
                  <Link href="/services">Services</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        {/* START NOW */}
        <div id="start-now" className="mobile-spacing-add tablet-spacing-add">
          <div className="container">
            <div className="row">
              <div className="col-lg-6 mobile-spacing-remove">
                <Image
                  src={StartNowImg}
                  alt="Start Now"
                  title="Start Now"
                  className="img-fluid"
                  unoptimized
                />
              </div>
              <div className="col-lg-6 right mobile-spacing-remove">
                <h2 className="main-head pattern">
                  For Formerly Fit Parents Who Want Their Spark{" "}
                  <span className="pattern-word"> Back</span>
                </h2>
                <p className="textdesc">
                  Let's be honest: You used to be active, energized, maybe even
                  the "fit one" in your friend group. You knew your way around a
                  gym or trail. You didn't need a third coffee by 3:00 PM
                </p>
                <p className="textdesc">And then… life happened. </p>
                <ul>
                  <li>Kids</li>
                  <li>Work</li>
                  <li>Stress</li>
                  <li>Schedule chaos</li>
                  <li>Which lead to</li>
                  <li>Late-night stress eating</li>
                  <li>Nagging aches that don't seem to heal</li>
                  <li>Hormonal shifts</li>
                  <li>A general feeling of ugh</li>
                </ul>
                <p className="textdesc">
                  <b>
                    You didn't lose your willpower. You lost your bandwidth.
                  </b>{" "}
                  And that's where LifeUP comes in.
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* ALL SERVICES */}
        <AllService />
        {/* STAY CONNECTED */}
        <Podcast />
        {/* <div
          id="stay-connected"
          className="space mobile-spacing-add tablet-spacing-add bgimg"
        >
          <div className="container">
            <div className="row">
              <h2 className="main-head pattern">
                Stay Connected: The LifeUP Newsletter
              </h2>
              <h4>For Parents Who Want Wisdom Without the Woo</h4>
              <p className="textdesc">Delivered weekly, always useful.</p>
              <p className="textdesc">Gut health that actually makes sense</p>
              <p className="textdesc">
                Mental wellness, motivation, and burnout-proofing
              </p>
              <p className="textdesc">
                Exercise and movement (no gym required)
              </p>
              <p className="textdesc">
                Nutrition and recipes for real families
              </p>
              <p className="textdesc">
                Real life stories and the latest research
              </p>
              <p className="textdesc">
                Above all: a reminder you're not alone in this journey
              </p>
              <Link
                className="common-btn yellowBtn"
                href="https://lifeuphealthcoaching.beehiiv.com/subscribe"
                target="_blank"
              >
                <button>Sign up for the Newsletter</button>
              </Link>
            </div>
          </div>
        </div> */}
        {/* RECLAIM */}
        <div id="reclam" className="mobile-spacing-add tablet-spacing-add">
          <div className="container">
            <div className="row">
              <div className="col-lg-6 left mobile-spacing-remove">
                <div className="reclam-bg">
                  <Image
                    src={Reclaim1}
                    alt="Reclaim1"
                    title="Reclaim1"
                    className="img-fluid Reclaim1"
                    unoptimized
                  />
                </div>
                <div className="reclam-img">
                  <Image
                    src={Reclaim2}
                    alt="Reclaim2"
                    title="Reclaim2"
                    className="img-fluid Reclaim2"
                    unoptimized
                  />
                </div>
              </div>
              <div className="col-lg-6 right mobile-spacing-remove">
                <h2 className="main-head pattern">
                  Ready to Reclaim <span className="pattern-word">Your</span>{" "}
                  Health?
                </h2>
                <p className="textdesc">
                  You don't need to "bounce back." You're not a beach ball.
                </p>
                <p className="textdesc">
                  You just need the tools, the support, and the permission to
                  start small.
                </p>
                <p className="textdesc">
                  Let's make this comeback feel doable—and actually kind of fun.
                </p>
                <p className="textdesc">
                  <b>Choose Your Starting Point:</b>
                </p>
                {/* <ul>
                  <li>Start Small - $3 Mini Course →</li>
                  <li>Advance to the Premium Course →</li>
                  <li>Go All In - Apply for Coaching →</li>
                </ul> */}
                <div className="all-btns">
                  <Link
                    className="common-btn yellowBtn"
                    href="/services/mini-course"
                  >
                    <button>$3 Mini Course</button>
                  </Link>
                  <Link
                    className="common-btn yellowBtn"
                    href="/services/private-coaching"
                  >
                    <button>Private Coaching</button>
                  </Link>
                  <Link
                    className="common-btn yellowBtn"
                    href="/services/premium-course"
                  >
                    <button>Premium Course</button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default page;
