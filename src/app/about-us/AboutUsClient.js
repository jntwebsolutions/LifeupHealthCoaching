"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import AboutUs from "../assests/about-us.webp";
import MiniCourse from "../assests/MiniCourse.webp";
import WorkWithMe from "../assests/work-with-me.webp";
import PrivateCoaching from "../assests/Private Coaching.webp";
import WhyLifeup from "../assests/why-lifeup.webp";
import FAQ from "../common/faq";
import Newsletter from "../common/podcast";
import RealTransformations from "../common/realtransformations";
import "./style.css";
const funFacts = [
  {
    target: 95,
    labelBottom: "of clients achieve measurable results in 12 weeks",
  },
  { target: 90, labelBottom: "of clients would recommend working with Derek" },
  {
    target: 100,
    labelBottom: "healthy habits tracked",
    isCustomText: true,
    labelTop: "100K+",
  },
];
export const metadata = {
  title: "Health and Wellness Coaching for Busy Parents & Professionals",
  description:
    "Transform your energy and habits with expert health and wellness coaching. My health and wellness coaching helps real people rebuild energy, balance, and confidence in the middle of real life.",
};
export default function Page() {
  const sectionRef = useRef(null);
  const [startAnim, setStartAnim] = useState(false);
  const [progress, setProgress] = useState(funFacts.map(() => 0));

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartAnim(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!startAnim) return;

    const durations = 1000; // ms
    const startTimes = performance.now();
    const animate = () => {
      const now = performance.now();
      const elapsed = now - startTimes;
      const newProgress = funFacts.map((fact, i) => {
        const val = Math.min((elapsed / durations) * fact.target, fact.target);
        return parseFloat(val.toFixed(0));
      });
      setProgress(newProgress);

      if (elapsed < durations) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [startAnim]);

  return (
    <>
      <div id="about-page" className="page-top-spacing">
        {/* BANNER */}
        <div id="page-banner" className="space bgimg">
          <div className="container">
            <div className="row">
              <h1 className="main-head">About Us</h1>
              <ul>
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>/</li>
                <li>
                  <Link href="/about-us">About Us</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        {/* ABOUT DEREK */}
        <div id="about-derek" className="mobile-spacing-add tablet-spacing-add">
          <div className="container">
            <div className="row">
              <div className="col-lg-6 col-md-12 left mobile-spacing-remove">
                <h2 className="main-head pattern">
                  About <span className="pattern-word">Derek</span>
                </h2>
                <p className="textdesc">
                  I help parents and busy professionals reclaim their energy—not
                  just physically, but emotionally too. Because when you feel
                  better, everything in your life lights up: your parenting,
                  your patience, your purpose, your performance.
                </p>
                <p className="textdesc">
                  With over 15 years of experience in health and wellness, I've
                  delivered 15,000+ private sessions, transformed organizations
                  across multiple industries, and tracked over 100,000 healthy
                  habits. My work combines deep coaching, habit science, and
                  behavioral analytics to help real people create lasting change
                  in their actual lives.
                </p>
                <p className="textdesc">
                  <b>
                    I don't believe in shame, shortcuts, or starving yourself
                    skinny. I believe in wins you can actually
                    sustain—especially when you're running on fumes.
                  </b>
                </p>
                <p className="textdesc">
                  I built my practice around one big truth:{" "}
                  <b>
                    The healthiest people aren't perfect. They're just
                    consistent—in ways that fit their real life.
                  </b>
                </p>
                <ul className="sessions">
                  <li>20,000+ sessions</li>
                </ul>
                <b>You're likely here because:</b>
                <ul>
                  <li>You used to feel fit. Now, you just feel tired.</li>
                  <li>
                    You want your energy back—but not from an impossible cleanse
                    or gym cult.
                  </li>
                  <li>
                    You'd love for someone to just hand you a plan that doesn't
                    add more stress to your already full plate.
                  </li>
                </ul>
                <p className="textdesc">
                  <b>That's exactly what I do.</b>
                </p>
              </div>
              <div className="col-lg-6 col-md-12 mobile-spacing-remove right">
                <Image
                  src={AboutUs}
                  alt="About Us"
                  title="About Us"
                  className="img-fluid"
                  unoptimized
                />
                <div className="experience">
                  <span>16</span>
                  Years of experience
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* WHAT I OFFER */}
        <div id="what-offer">
          <div className="container">
            <div className="row">
              <h2 className="main-head pattern">
                What I <span className="pattern-word">Offer</span>
              </h2>
              <div className="row all-boxes">
                <div className="col-lg-4 col-md-12 padding-0">
                  <div className="offer-box">
                    <Image
                      src={MiniCourse}
                      alt="$3 Mini Course"
                      title="$3 Mini Course"
                      className="img-fluid"
                      unoptimized
                    />
                    <div className="content">
                      <h2 className="main-head">
                        $3 Mini Course Eat the Apple, Climb the Stairs, Hit the
                        Hay
                      </h2>
                      <p className="textdesc">
                        Your no-fluff reentry point to feeling better. This
                        3-day jumpstart gives you real wins in less than 15
                        minutes a day—without meal prep meltdowns or sunrise
                        bootcamps.
                      </p>
                      <Link
                        className="common-btn yellowBtn"
                        href="/services/mini-course/"
                      >
                        <button>Try the $3 Mini Course</button>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-12 padding-0">
                  <div className="offer-box apply-now">
                    <Image
                      src={WorkWithMe}
                      alt="The Full Comeback: Derek’s Premium Coaching Course"
                      title="The Full Comeback: Derek’s Premium Coaching Course"
                      className="img-fluid"
                      unoptimized
                    />
                    <div className="content">
                      <h2 className="main-head">
                        The Full Comeback: Derek's Premium Coaching Course
                      </h2>
                      <p className="textdesc">
                        You've tried the quick fixes. Now it's time for the full
                        reset. This premium program is for parents who are done
                        dabbling. You want energy you can count on. A body that
                        works with you—not against you. And a plan that finally
                        fits your real life (kids, career, chaos and all).
                      </p>
                      <Link
                        className="common-btn yellowBtn"
                        href="https://derekopperman-uv.xperiencify.io/eat-the-apple-take-the-stairs-hit-the-hay/https-derekopperman-uvxperiencifyio-eat-the-apple-take-the-stairs-hit-the-hay-/"
                      >
                        <button>Learn More About the Full Comeback</button>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-12 padding-0">
                  {" "}
                  <div className="offer-box">
                    <Image
                      src={PrivateCoaching}
                      alt="Private Coaching"
                      title="Private Coaching"
                      className="img-fluid"
                      unoptimized
                    />
                    <div className="content">
                      <h2 className="main-head">Private Coaching</h2>
                      <p className="textdesc">
                        Ready to go deeper? We'll build a completely
                        personalized plan using lab tests, targeted nutrition
                        protocols, and habit tracking to restore not just your
                        health, but your confidence and sense of control. Think
                        of it as having a health detective and accountability
                        partner rolled into one—someone who actually gets your
                        life and meets you exactly where you are.
                      </p>
                      <Link
                        className="common-btn yellowBtn"
                        href="https://calendly.com/lifeup-health/20min?back=1&month=2025-10"
                      >
                        <button>Apply for Private Coaching</button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* WHY LIFEUP? */}
        <div id="why-lifeup" className="space">
          <div className="container">
            <div className="row">
              <div className="col-lg-6 col-md-12 left">
                <h2 className="main-head pattern">
                  Why <span className="pattern-word">LifeUP?</span>
                </h2>
                <p className="textdesc">
                  Because you're tired of plans that ignore your actual life.
                </p>
                <p className="textdesc">
                  At LifeUP, we don't just hand you another program to fail at.
                  We meet you in the chaos of real parenthood—the packed
                  schedules, the decision fatigue, the guilt about not doing
                  "enough."
                </p>
                <p className="textdesc">
                  Derek's approach isn't about perfection or quick fixes. It's
                  about finding what actually works for your body, your
                  schedule, and your sanity. Whether you start with the $3 mini
                  course or dive into private coaching, you'll get strategies
                  that respect your reality instead of demanding you change your
                  entire life overnight.
                </p>
                <p className="textdesc">
                  We believe the healthiest people aren't perfect—they're just
                  consistent in ways that fit their real life.
                </p>
                <div className="funfacts-wrapper" ref={sectionRef}>
                  <div className="funfacts-wrapper" ref={sectionRef}>
                    <div className="funfacts-container">
                      {funFacts.map((fact, index) => {
                        const value = progress[index];
                        const deg = (value / 100) * 360;
                        return (
                          <div className="funfact-item" key={index}>
                            <div
                              className="circular-progress"
                              style={{
                                background: `conic-gradient(black ${deg}deg, white 0deg)`,
                              }}
                            >
                              <span className="progress-text">
                                {fact.isCustomText
                                  ? fact.labelTop
                                  : `${value}%`}
                              </span>
                            </div>
                            <p className="funfact-text">{fact.labelBottom}</p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-md-12">
                <Image
                  src={WhyLifeup}
                  alt="Why Lifeup"
                  title="Why Lifeup"
                  className="img-fluid"
                  unoptimized
                />
              </div>
            </div>
          </div>
        </div>
        {/* REAL PEOPLE REAL TRANSFORMATIONS */}
        <RealTransformations />
        {/* FAQ */}
        <FAQ />
        {/* NEWSLETTER */}
        <Newsletter />
      </div>
    </>
  );
}
