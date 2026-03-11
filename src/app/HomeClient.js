"use client";

import React from "react";
import Image from "next/image";
import BannerRight from "./assests/banner-right.webp";
import banner2 from "./assests/alone.webp";
import sharpandincontrol from "./assests/You used to , sharp, and in control. Now you're just trying to make it to bedtime.webp";
import Slider from "react-slick";
import NoteDerek from "./assests/A Note from Derek.webp";
import YellowBg from "./assests/Reclaim1.webp";
import { FaQuoteLeft } from "react-icons/fa";
import FAQ from "./common/faq";
import Podcast from "./common/podcast";
import AllServices from "./common/allservice";
import Edwin from "./assests/Edwin U. B&A.webp";
import Chantelle from "./assests/Chantelle B&A.webp";
import Andrew from "./assests/Andrew Loeb B&A.webp";
// CSS
import "./home.css";
import Link from "next/link";

const Page = () => {
  const settings1 = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };
  const settings2 = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 2,
    responsive: [
      {
        breakpoint: 768, // for tablets & mobile
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <>
      <div id="home" className="page-top-spacing">
        {/* BANNER */}
        <div id="banner" className="space">
          <div className="container">
            <Slider {...settings1}>
              {/* Slide 1 */}
              <div className="container">
                <div className="row align-items-center">
                  <div className="col-md-12 col-lg-6 text mobile-spacing-remove">
                    <h6 className="small-head">The Wake Up Call</h6>
                    <h1 className="main-head">
                      You used to{" "}
                      <span style={{ color: "#ECE103" }}>feel strong</span>,
                      sharp, and in control. Now you're just trying to make it
                      to bedtime.
                    </h1>
                    <p className="textdesc">
                      You're smart. You're capable. You're stretched to the
                      breaking point. Let's fix that—without adding another
                      impossible standard to your list.
                    </p>
                    <Link
                      className="common-btn yellowBtn"
                      href="/services/mini-course"
                    >
                      <button>Try the $3 Mini Course</button>
                    </Link>
                  </div>
                  <div className="col-md-12 col-lg-6 img mobile-spacing-remove">
                    <Image
                      src={sharpandincontrol}
                      alt="You used to , sharp, and in control. Now you're just trying to make it to bedtime"
                      title="You used to , sharp, and in control. Now you're just trying to make it to bedtime"
                      className="img-fluid"
                      unoptimized
                    />
                  </div>
                </div>
              </div>
              {/* Slide 2 */}
              <div className="container">
                <div className="row align-items-center">
                  <div className="col-md-12 col-lg-6 text mobile-spacing-remove">
                    <h6 className="small-head">The Reframe</h6>
                    <h2 className="main-head">
                      Your fit{" "}
                      <span style={{ color: "#ECE103" }}>
                        Coworker isn't better
                      </span>{" "}
                      than you. They just have a system that works.
                    </h2>
                    <p className="textdesc">
                      No two hour workouts. No "just push harder." Just a real
                      plan for parents with real schedules and real stress.
                    </p>
                    <Link
                      className="common-btn yellowBtn"
                      href="/services/mini-course"
                    >
                      <button>Start Here for $3</button>
                    </Link>
                  </div>
                  <div className="col-md-12 col-lg-6 img mobile-spacing-remove">
                    <Image
                      src={banner2}
                      alt="Your fit Coworker isn't better than you. They just have a system that works."
                      title="Your fit Coworker isn't better than you. They just have a system that works."
                      className="img-fluid"
                      unoptimized
                    />
                  </div>
                </div>
              </div>
              {/* Slide 3 */}
              <div className="container">
                <div className="row align-items-center">
                  <div className="col-md-12 col-lg-6 text mobile-spacing-remove">
                    <h6 className="small-head">The Invitation</h6>
                    <h2 className="main-head">
                      It's not{" "}
                      <span style={{ color: "#ECE103" }}>About abs</span>. It's
                      about feeling like yourself again.
                    </h2>
                    <p className="textdesc">
                      Your kids are watching. Show them what self-respect looks
                      like—without burning yourself out to get there. Start
                      small. Start smart. Start now.
                    </p>
                    <Link
                      className="common-btn yellowBtn"
                      href="/services/mini-course"
                    >
                      <button>Get Your First Win Today</button>
                    </Link>
                  </div>
                  <div className="col-md-12 col-lg-6 img mobile-spacing-remove">
                    <Image
                      src={BannerRight}
                      alt="It's not About abs. It's about feeling like yourself again."
                      title="It's not About abs. It's about feeling like yourself again."
                      className="img-fluid"
                      unoptimized
                    />
                  </div>
                </div>
              </div>
            </Slider>
          </div>
        </div>
        {/* NOTE */}
        <div id="note-from-derek" className="mobile-spacing-add">
          <div className="container">
            <div className="row">
              <div className="col-lg-5 col-md-12 left mobile-spacing-remove">
                <div className="NoteDerek">
                  <Image
                    src={YellowBg}
                    alt="YellowBg"
                    title="YellowBg"
                    className="YellowBg"
                  ></Image>
                  <Image
                    src={NoteDerek}
                    alt="A Note from Derek"
                    title="A Note from Derek"
                    className="A-Note-from-Derek"
                  ></Image>
                </div>
                <div className="NoteDerekName">Derek Opperman</div>
              </div>
              <div className="col-lg-7 col-md-12 right mobile-spacing-remove">
                <div className="quote">
                  <FaQuoteLeft />
                </div>
                <h2 className="main-head">
                  A Note from <span className="pattern-word">Derek</span>
                </h2>
                <p className="textdesc derek">Hi, I'm Derek.</p>
                <p className="textdesc">
                  I coach high-performing parents—mid-career, mid-chaos—who feel
                  like their health has slipped too far to fix.
                  <br />
                  You're not lazy. You're not broken. You're just buried under
                  responsibilities no one prepared you for.
                </p>
                <p className="textdesc p-b-0">
                  My $3 Mini Course gives you a quick win.
                </p>
                <ul className="health-related">
                  <li>15 health-related certifications </li>
                  <li>20,000+ sessions </li>
                </ul>
                <br></br>
                <p>
                  If you're done with crash diets, shame spirals, and advice
                  that ignores your actual life—let's work together.
                </p>
                <div className="experience">
                  <span>16</span>
                  Years of experience
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* SERVICES */}
        <AllServices />
        {/* REAL PEOPLE */}
        <div id="real-people">
          <div className="container">
            <div className="row">
              <h2 className="main-head">Real People. Real Transformations</h2>
              <Slider {...settings2}>
                {/* Slide 1 */}
                <div className="container">
                  <div className="row align-items-center">
                    <div className="col-md-6 real-people-slider">
                      <Image
                        src={Andrew}
                        alt="Andrew B&A"
                        title="Andrew B&A"
                        className="img-fluid"
                        unoptimized
                      />
                      <div className="before-after">
                        <div className="before">
                          <p>before</p>
                        </div>
                        <div className="after">
                          <p>after</p>
                        </div>
                      </div>
                      <div className="real-people-slider-content">
                        <h2 className="main-head">Andrew</h2>
                        <p className="textdesc">
                          “Through Derek’s guidance, I now find joy in moving
                          six times a week, something I never thought possible.
                          The challenge also pushed me to go 100 days
                          alcohol-free, and as a result, I’m experiencing more
                          energy, focus, and drive than ever before. My
                          confidence in life has grown tremendously which has
                          positively impacted my business and personal
                          relationships.
                        </p>
                        <p className="textdesc">
                          Derek is a coach who deeply cares about his clients
                          and genuinely wants to see them live the life of their
                          dreams. I highly recommend LifeUP for anyone looking
                          to transform both their body and mind!”
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Slide 2 */}
                <div className="container">
                  <div className="row align-items-center">
                    <div className="col-md-6 real-people-slider">
                      <Image
                        src={Chantelle}
                        alt="Chantelle B&A"
                        title="Chantelle B&A"
                        className="img-fluid"
                        unoptimized
                      />
                      <div className="before-after">
                        <div className="before">
                          <p>before</p>
                        </div>
                        <div className="after">
                          <p>after</p>
                        </div>
                      </div>
                      <div className="real-people-slider-content">
                        <h2 className="main-head">Chantelle</h2>
                        <p className="textdesc">
                          “Derek has coached me through frequent special events,
                          TRAVELING and dealing with disrupted routines,
                          tailgating strategies, a very stressful cross-country
                          move, my obsession with eating out... pretty much
                          anything life can throw at you! He is empathetic and
                          attentive to both your physical and mental needs…
                        </p>
                        <p className="textdesc">
                          While life continues to ebb and flow, I feel much more
                          in control by being equipped and educated, and much
                          more prepared to integrate lifelong practices to avoid
                          getting too far off track again. Most importantly, I
                          SEE it's possible to make the changes I want through
                          the fundamentals of focused diet and exercise because
                          of him!”
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Slide 3 */}
                <div className="container">
                  <div className="row align-items-center">
                    <div className="col-md-6 real-people-slider">
                      <Image
                        src={Edwin}
                        alt="Edwin U B&A"
                        title="Edwin U B&A"
                        className="img-fluid"
                        unoptimized
                      />
                      <div className="before-after">
                        <div className="before">
                          <p>before</p>
                        </div>
                        <div className="after">
                          <p>after</p>
                        </div>
                      </div>
                      <div className="real-people-slider-content">
                        <h2 className="main-head">Edwin U.</h2>
                        <p className="textdesc">
                          Prior to LifeUP, I found myself falling in and out of
                          different coaching programs, causing my weight to
                          yo-yo constantly. I was frustrated because I wouldn't
                          see the results I wanted despite my efforts. I felt
                          hopeless.
                        </p>
                        <p className="textdesc">
                          This program has been amazing because Derek has always
                          been on top of my workout plan, dietary/nutritional
                          plan, and overall motivation. He showed me how to
                          prepare food properly and even gave me some solutions
                          to accommodate my work schedule. Now, I have to say
                          that I have never felt better! I love working with
                          Derek because he cares about his clients, and can't
                          wait to discover what we build in the future!
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Slider>
            </div>
          </div>
        </div>
        {/* FAQ */}
        <FAQ />
        {/* NEWSLETTER */}
        <Podcast />
      </div>
    </>
  );
};

export default Page;
