"use client";
import React from "react";
import "./style.css";
import Image from "next/image";
import MoreCourses from "../../common/morecourses";
import SingleFaq from "../../common/singlefaq";
import { HiOutlineArrowRight } from "react-icons/hi";
import { HiOutlinePhone } from "react-icons/hi";
import { BsUniversalAccess } from "react-icons/bs";
import { CiStar } from "react-icons/ci";
import { LuCalendar } from "react-icons/lu";
import MeetYourCoach from "../../common/meetyourcoach";
import RealTransformations from "../../common/realtransformations";
import PrivateCoaching from "../../assests/Private Coaching for Real-Life Parents.webp";
import Pattern from "../../assests/Reclaim1.webp";
import AboutWillpower from "../../assests/AboutWillpower.webp";
import SpottheHiddenStressors from "../../assests/Spot the Hidden Stressors.webp";
import BuildAPlanThatFitsYourRealLife from "../../assests/Build A Plan That Fits Your Real Life.webp";
import CreateMomentumYouCanKeep from "../../assests/Create Momentum You Can Keep.webp";
import ExpectImage from "../../assests/Expect.webp";
import OneTimePayment from "../../assests/One-time-payment.webp";
import InstantAccess from "../../assests/Instant-access.webp";
import LifetimeBenefit from "../../assests/Lifetime-benefit.webp";
import TriedEverything from "../../assests/TriedEverything.webp";
import appointmenttoday from "../../assests/appointment-today.webp";
import FullComeback from "../../assests/FullComeback.webp";
import PrivateCoachingImg from "../../assests/Private Coaching.webp";
import Link from "next/link";
const page = () => {
  const singlefaqsData = [
    {
      question: "What if I’m not “fit enough” or don’t have a routine?",
      answer:
        "Yes, it’s genuinely just $3. There are no hidden fees, subscriptions, or upsells inside the course. We believe real wellness should be accessible—and this is our way of helping more people get started.",
    },
    {
      question:
        "I’ve tried things before and nothing stuck. What makes this different?",
      answer:
        "Integrative Health Coaching supports your whole wellness journey. It’s a collaborative process that helps you define your goals and make sustainable changes with expert guidance, accountability, and encouragement.",
    },
    {
      question:
        "Do I need to track calories, weigh myself, or use fitness apps?",
      answer:
        "In the first session, we'll explore your goals, current habits, health history, and create a personalized roadmap to help you achieve long-lasting improvements.",
    },
    {
      question: "What if I fall off or miss a week?",
      answer:
        "In the first session, we'll explore your goals, current habits, health history, and create a personalized roadmap to help you achieve long-lasting improvements.",
    },
    {
      question: "Is this therapy?",
      answer:
        "In the first session, we'll explore your goals, current habits, health history, and create a personalized roadmap to help you achieve long-lasting improvements.",
    },
    {
      question: "How do I apply or get started?",
      answer:
        "In the first session, we'll explore your goals, current habits, health history, and create a personalized roadmap to help you achieve long-lasting improvements.",
    },
  ];
  return (
    <>
      {/* PRIVATE COACHING */}
      <div id="private-coaching" className="page-top-spacing">
        <section
          id="private-coaching-banner"
          className="mobile-spacing-add tablet-spacing-add"
        >
          <div className="container">
            <div className="row">
              <Image
                src={PrivateCoaching}
                alt="Private Coaching for Real-Life Parents"
                title="Private Coaching for Real-Life Parents"
                className="img-fluid Reclaim2 mobile-spacing-remove"
                unoptimized
              />
              <div className="banner-text mobile-spacing-remove">
                <h1 className="main-head">
                  Private Coaching for Real-Life Parents
                </h1>
                <p className="textdesc">
                  When you're ready, I'll walk with you every step of the way.
                </p>
                <p className="textdesc textbold">
                  You're not chasing abs—you're chasing energy, stability, and a
                  version of yourself you actually like in the mirror.
                </p>
                <Link
                  className="common-btn yellowBtn"
                  href="https://calendly.com/lifeup-health/20min?back=1&month=2025-10"
                  target="_blank"
                >
                  <button>
                    Schedule Your Discovery Call <HiOutlineArrowRight />
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </section>
        {/* ABOUT WILLPOWER */}
        <section
          id="about-willpower"
          className="mobile-spacing-add tablet-spacing-add"
        >
          <div className="container">
            <div className="row">
              <h2 className="main-head mobile-spacing-remove">
                This Isn't About Willpower<br></br>
                It's About Having a Plan That Works for You
              </h2>
            </div>
            <div className="row about-willpower-top">
              <div className="col-md-7 left mobile-spacing-remove">
                <p className="textdesc">
                  If willpower was the answer, you'd have figured this out by
                  now. You've tried waking up earlier, cutting carbs, following
                  fitness influencers, and starting fresh every Monday. But
                  nothing sticks—because those plans weren't built for real
                  life. Your life
                  <br></br> <br></br>
                  My clients aren't lazy. They're exhausted. From juggling work
                  and kids, to-do lists and dinner prep, their energy isn't just
                  low—it's constantly spent on everyone but themselves.
                </p>
                <p className="textdesc">
                  They don't need another strict diet, punishing workout, or
                  empty "you got this" pep talk.
                </p>
                <p className="textdesc">
                  <b>They need:</b>
                </p>
                <ul>
                  <li>
                    <span>✅</span> Relief from decision fatigue around health
                    choices
                  </li>
                  <li>
                    <span>✅</span> Stability in their daily routine that
                    actually feels sustainable
                  </li>
                  <li>
                    <span>✅</span> A way to feel in control of their body again
                  </li>
                  <li>
                    <span>✅</span> A safe space to be honest about what's
                    really not working
                  </li>
                  <li>
                    <span>✅</span> Permission to prioritize themselves without
                    the guilt spiral
                  </li>
                </ul>
                <Link className="common-btn yellowBtn" href="/contact-us">
                  <button>
                    Ready for a Plan That Actually Works? Apply Now{" "}
                    <HiOutlineArrowRight />
                  </button>
                </Link>
              </div>
              <div className="col-md-5 right">
                <div className="image1">
                  <Image
                    src={Pattern}
                    alt="Pattern"
                    title="Pattern"
                    className="img-fluid"
                    unoptimized
                  />
                </div>
                <div className="image2">
                  <Image
                    src={AboutWillpower}
                    alt="About Willpower"
                    title="About Willpower"
                    className="img-fluid About Willpower"
                    unoptimized
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* BURNING OUT */}
        <section
          id="burning-out"
          className="mobile-spacing-add tablet-spacing-add"
        >
          <div className="container">
            <div className="row">
              <h2 className="main-head mobile-spacing-remove">
                Together, We'll Reset Without Burning Out
              </h2>
              <p className="textdesc mobile-spacing-remove">
                This coaching isn't about forcing change—it's about making space
                for it. Every step we take is grounded in your current reality,
                not someone else's idea of what success should look like.
                <br></br>
                No extremes. No shame. Just doable steps that finally feel like
                they belong in your actual life.
              </p>
            </div>
            <div className="row top">
              <div className="col-lg-4 col-md-12 mobile-spacing-remove">
                <div className="left icon-box">
                  <div className="icon">
                    <Image
                      src={SpottheHiddenStressors}
                      alt="Spot the Hidden Stressors"
                      title="Spot the Hidden Stressors"
                      className="img-fluid Reclaim2"
                      unoptimized
                    />
                  </div>
                  <h3>Spot the Hidden Stressors</h3>
                  <p className="textdesc">
                    We'll start with a full-picture lifestyle audit—covering
                    sleep, stress, nutrition, energy, and movement patterns.
                    You'll finally understand what's been secretly draining you
                    and what your body is actually asking for. Sometimes the
                    smallest leaks cause the biggest fatigue.
                  </p>
                </div>
              </div>
              <div className="col-lg-4 col-md-12 mobile-spacing-remove">
                <div className="midle icon-box">
                  <div className="icon">
                    <Image
                      src={BuildAPlanThatFitsYourRealLife}
                      alt="Spot the Hidden Stressors"
                      title="Spot the Hidden Stressors"
                      className="img-fluid Reclaim2"
                      unoptimized
                    />
                  </div>
                  <h3>Build A Plan That Fits Your Real Life</h3>
                  <p className="textdesc">
                    No cookie-cutter routines here. Whether your days are packed
                    with back-to-back meetings, school drop-offs, or completely
                    unpredictable shifts, we'll create a flexible plan that
                    actually supports you through it all. Think: realistic
                    meals, achievable movement that fits in your living room,
                    and mental space you didn't know you could reclaim.
                  </p>
                </div>
              </div>
              <div className="col-lg-4 col-md-12 mobile-spacing-remove">
                <div className="right icon-box">
                  <div className="icon">
                    <Image
                      src={CreateMomentumYouCanKeep}
                      alt="Spot the Hidden Stressors"
                      title="Spot the Hidden Stressors"
                      className="img-fluid Reclaim2"
                      unoptimized
                    />
                  </div>
                  <h3>Create Momentum You Can Keep</h3>
                  <p className="textdesc">
                    We'll make consistency feel doable—not like another item on
                    your impossible to-do list. With weekly check-ins and
                    between-session support, you'll finally break free from the
                    start-stop cycle that's been exhausting you. You'll build
                    real progress, day by day, that feels steady and
                    self-led—not forced or fragile.
                  </p>
                </div>
              </div>
              <Link className="common-btn blackBtn" href="/contact-us">
                <button>
                  Apply for Private Coaching <HiOutlineArrowRight />
                </button>
              </Link>
            </div>
          </div>
        </section>
        {/* EXPECT FROM PRIVATE COACHING */}
        <section id="expect" className="mobile-spacing-add tablet-spacing-add">
          <div className="container">
            <div className="row">
              <h2 className="main-head mobile-spacing-remove">
                What to Expect From Private Coaching
              </h2>
              <p className="textdesc mobile-spacing-remove">
                Coaching with me isn't just a call once a week—it's a complete
                support system built around your real life, challenges, and
                goals. Here's what's included:
              </p>
            </div>
            <div className="row expect-top">
              <div className="col-lg-6 col-md-12 mobile-spacing-remove">
                <Image
                  src={ExpectImage}
                  alt="Expect"
                  title="Expect"
                  className="img-fluid"
                  unoptimized
                />
              </div>
              <div className="col-lg-6 col-md-12 right mobile-spacing-remove">
                <div className="icon-list">
                  <p>
                    <span>✅</span>
                    Personalized Health & Lifestyle Audit
                  </p>
                  <p className="textdesc">
                    We'll start with a deep dive into your routines, energy
                    patterns, nutrition, sleep, and stress levels to identify
                    what's helping—and what's secretly sabotaging you.
                  </p>
                </div>
                <div className="icon-list top">
                  <p>
                    <span>✅</span>
                    Weekly Check-Ins (Zoom or Phone)
                  </p>
                  <p className="textdesc">
                    Consistent, judgment-free coaching calls to track your
                    progress, troubleshoot challenges in real time, and make
                    adjustments as life happens.
                  </p>
                </div>
                <div className="icon-list top">
                  <p>
                    <span>✅</span>
                    On-Demand Messaging Support (Mon–Fri)
                  </p>
                  <p className="textdesc">
                    Quick questions, mid-week check-ins, or moments when you
                    need guidance—I'm here between sessions when real life gets
                    messy.
                  </p>
                </div>
                <div className="icon-list top">
                  <p>
                    <span>✅</span>
                    Custom Plan That Actually Fits Your Life
                  </p>
                  <p className="textdesc">
                    Your goals, your pace, your reality. We build flexible
                    routines that support your energy instead of draining
                    it—even on your most chaotic days.
                  </p>
                </div>
                <div className="icon-list top">
                  <p>
                    <span>✅</span>
                    Private Access to Resources & Tools
                  </p>
                  <p className="textdesc">
                    Journals, templates, checklists, and bite-sized guides you
                    can use at your own pace—practical tools that make lasting
                    change feel totally doable.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* TRIED EVERYTHING ELSE */}
        <section
          id="tried-everything-else"
          className="mobile-spacing-add tablet-spacing-add"
        >
          <div className="container">
            <div className="row">
              <div className="col-md-6 left mobile-spacing-remove">
                <h2 className="main-head">
                  This Is for You If You've Tried Everything Else
                </h2>
                <p className="textdesc">
                  You're not lazy or broken. You just haven't had the right
                  tools—or the right guide who actually gets your life.
                </p>
                <ul>
                  <li>
                    <span>✅</span>You've tried countless plans before but
                    couldn't keep them up
                  </li>
                  <li>
                    <span>✅</span>You're overwhelmed and exhausted by endless
                    daily decisions about health
                  </li>
                  <li>
                    <span>✅</span>You want sustainable energy, not a fitness
                    model body
                  </li>
                  <li>
                    <span>✅</span>You're completely done with shame-based
                    programs and quick fixes
                  </li>
                  <li>
                    <span>✅</span>You're ready to try something different—with
                    real support that meets you where you are
                  </li>
                </ul>
                <Link className="common-btn blackBtn" href="/contact-us">
                  <button>
                    Finally Get the Support You Deserve <HiOutlineArrowRight />
                  </button>
                </Link>
              </div>
              <div className="col-md-6 right mobile-spacing-remove">
                <div className="image2">
                  <Image
                    src={TriedEverything}
                    alt="About Willpower"
                    title="About Willpower"
                    className="img-fluid About Willpower"
                    unoptimized
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* DISCOVERY CALL INVITE */}
        <section id="discovery-call-invite">
          <div className="container discovery-call-invite-inner">
            <div className="row">
              <h2 className="main-head">Still Not Sure? Let's Talk</h2>
              <p className="textdesc">
                Not sure if coaching is right for you? Let's have a real
                conversation about where you are and where you want to be.
                <br></br> No pitch, no pressure—just honest guidance about your
                best next step.
              </p>
              <div className="double-btn">
                <Link
                  className="common-btn yellowBtn"
                  href="https://calendly.com/lifeup-health/20min?back=1&month=2025-10"
                  target="_blank"
                >
                  <button>
                    Book a Discovery Call First <HiOutlineArrowRight />
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </section>
        {/* MEET YOUR COACH */}
        <MeetYourCoach />
        {/* REAL PEOPLE REAL TRANSFORMATIONS */}
        <RealTransformations />
        {/* MORE COURSES */}
        <div id="more-courses">
          <div className="container">
            <div className="row">
              <h2 className="main-head pattern">
                More Courses for <span className="pattern-word">You</span>
              </h2>
              <div className="row more-courses-boxes">
                <div className="col-lg-6 col-md-12 left">
                  <Image
                    src={FullComeback}
                    alt="The Full Comeback: Derek’s Premium Coaching Course"
                    title="The Full Comeback: Derek’s Premium Coaching Course"
                    className="img-fluid"
                    unoptimized
                  />
                  <div className="text">
                    <h2 className="main-head">
                      The Full Comeback: Derek's Premium Coaching Course
                    </h2>
                    <p className="textdesc">
                      You've tried the quick fixes. Now it's time for the full
                      reset.
                      <br></br>
                      This premium program is for parents who are done dabbling.
                      You want energy you can count on. A body that works with
                      you - not against you. And a plan that finally fits your
                      real life (kids, career, chaos and all).
                    </p>
                    <Link
                      className="common-btn yellowBtn"
                      href="/services/premium-course"
                    >
                      <button>Learn More About the Full Comeback</button>
                    </Link>
                  </div>
                </div>
                <div className="col-lg-6 col-md-12 right">
                  <Image
                    src={PrivateCoaching}
                    alt="Private Coaching 1-on-1 support for real change that lasts."
                    title="Private Coaching 1-on-1 support for real change that lasts."
                    className="img-fluid"
                    unoptimized
                  />
                  <div className="text">
                    <h2 className="main-head">
                      Hit Reset on Your Health for Just $3
                    </h2>
                    <p className="textdesc">
                      A Mini Course for Real Life. Real Change.
                      <br></br>
                      This isn’t a cleanse, a diet, or a bootcamp. It’s a reset
                      button—for your energy, your body, and your mindset. This
                      isn’t just theory—it’s a hands-on reset built to help you
                      feel better, think clearer, and take control of your
                      health in ways that actually last.
                      <br></br>
                      Proven, Simple System | Built-In Accountability |
                      Ridiculously Affordable | Fits Your Life
                    </p>
                    <Link
                      className="common-btn yellowBtn"
                      href="/services/mini-course"
                    >
                      <button>Apply for $3 mini course</button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* FAQ */}
        <SingleFaq singlefaqs={singlefaqsData} />
        {/* APPLY FOR COACHING NOW */}
        <section id="apply" className="mobile-spacing-add tablet-spacing-add">
          <div className="container apply-inner bgimg">
            <div className="row">
              <h2 className="main-head">Apply for Coaching Now</h2>
              <p className="textdesc">
                Take the first step toward real energy, structure, and
                support—built for your actual life. Fill out a quick form, and
                I’ll personally reach out within 48 hours to see if we’re a good
                fit.
              </p>
              <Link
                className="common-btn yellowBtn"
                href="/contact-us"
              >
                <button>
                  <span>✅</span>Yes, book time with Derek{" "}
                  <HiOutlineArrowRight />
                </button>
              </Link>
              <ul className="bottom-list">
                <li>
                  <span>
                    {" "}
                    <Image
                      src={OneTimePayment}
                      alt="One-time payment"
                      title="One-time payment"
                      className="img-fluid"
                      unoptimized
                    />
                  </span>
                  One-time payment
                </li>
                <li>
                  <span>
                    {" "}
                    <Image
                      src={InstantAccess}
                      alt="Instant Access"
                      title="Instant Access"
                      className="img-fluid"
                      unoptimized
                    />
                  </span>
                  Instant access
                </li>
                <li>
                  <span>
                    {" "}
                    <Image
                      src={LifetimeBenefit}
                      alt="Life time Benefit"
                      title="Life time Benefit"
                      className="img-fluid"
                      unoptimized
                    />
                  </span>
                  Lifetime benefit
                </li>
              </ul>
            </div>
          </div>
        </section>
        {/* ENROLLMENT */}
        <div id="appointment-today">
          <div className="appointment-today-inner">
            <div className="container">
              <div className="col-md-6 left">
                <div className="contant">
                  <h2 className="main-head">Schedule Your Appointment Today</h2>
                  <p className="textdesc">
                    Book your free consultation today and discover how we can
                    help you achieve your goals
                  </p>
                  <div className="icon-list-outer">
                    <div className="icon-list">
                      <div className="icon">
                        <HiOutlinePhone />
                      </div>
                      <div className="text">20-min free call</div>
                    </div>
                    <div className="icon-list">
                      <div className="icon">
                        <BsUniversalAccess />
                      </div>
                      <div className="text">Same-day availability</div>
                    </div>
                    <div className="icon-list">
                      <div className="icon">
                        <CiStar />
                      </div>
                      <div className="text">Expert guidance</div>
                    </div>
                  </div>
                  <Link
                    className="common-btn blackBtn"
                    href="https://calendly.com/lifeup-health/20min?back=1&month=2025-10"
                    target="_blank"
                  >
                    <button>
                      <LuCalendar /> Book Your Free Appointment Now
                    </button>
                  </Link>
                  <p className="textdesc call-us">
                    Prefer to talk? Call us at{" "}
                    <Link href="tel:(310) 683-3374">(310) 683-3374</Link>
                  </p>
                </div>
              </div>
              <div className="col-md-6"></div>
            </div>
          </div>
          <div className="container-fluid appointment-today-img">
            <div className="row">
              <div className="col-md-6"></div>
              <div className="col-md-6 p-0">
                <Image
                  src={appointmenttoday}
                  alt="appointment-today"
                  title="appointment-today"
                  className="img-fluid"
                  unoptimized
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default page;
