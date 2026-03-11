"use client";
import React, { useRef,useState } from "react";
import Image from "next/image";
import ReCAPTCHA from "react-google-recaptcha";
import { HiOutlineArrowRight } from "react-icons/hi";
import { HiArrowRight } from "react-icons/hi";
import Link from "next/link";
import MeetYourCoach from "../../common/meetyourcoach";
import RealTransformations from "../../common/realtransformations";
import MoreCourses from "../../common/morecourses";
import SingleFaq from "../../common/singlefaq";
import PremiumCoaching from "../../assests/premium-coaching-banner.webp";
import planFitsLeft from "../../assests/plan-fits-left.webp";
import GoalSetting from "../../assests/Goal Setting.webp";
import Nutrition from "../../assests/Nutrition.webp";
import MoveYourWay from "../../assests/Move Your Way.webp";
import ResetYourRest from "../../assests/Reset Your Rest.webp";
import StackYourHabits from "../../assests/Stack Your Habits.webp";
import SoundsRight from "../../assests/Sounds-Right.webp";
import HowYourLifeMightLookAfterThis from "../../assests/How Your Life Might Look After This.webp";
import YouAreNotAloneInThis from "../../assests/You're Not Alone in This.webp";
import OneTimePayment from "../../assests/One-time-payment.webp";
import InstantAccess from "../../assests/Instant-access.webp";
import LifetimeBenefit from "../../assests/Lifetime-benefit.webp";
import ReadyToFeelLikeYouAgain from "../../assests/Rest sleep module waking up.webp";
import ProfileImage from "../../assests/Profile Image.webp";
import HitResetonYourHealth from "../../assests/The Secret to Making Change Stick.webp";
import PrivateCoachingImg from "../../assests/Private Coaching.webp";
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
  const sendServiceEmail = (e) => {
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
        "NdokD5IeTYn3paW4K" // 🟩 Your EmailJS Public Key
      )
      .then(
        (result) => {
          console.log("✅ Email sent:", result.text);
          e.target.reset();
          setCaptchaVerified(false);
        },
        (error) => {
          console.error("❌ Error:", error.text);
        }
      );
  };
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
      <div id="one-habit" className="page-top-spacing">
        {/* BANNER */}
        <section
          id="private-coaching-banner"
          className="mobile-spacing-add tablet-spacing-add"
        >
          <div className="container">
            <div className="row">
              <Image
                src={PremiumCoaching}
                alt="Premium Coaching"
                title="Premium Coaching"
                className="img-fluid mobile-spacing-remove"
                unoptimized
              />
              <div className="banner-text mobile-spacing-remove">
                <h1 className="main-head">
                  Transform Your Lifestyle—One Habit at a Time
                </h1>
                <p className="textdesc">Ready to go beyond the quick win?</p>
                <p className="textdesc textbold">
                  This premium program is your personal roadmap to lasting
                  energy, confidence, and balance. It's time to feel like you
                  again.
                </p>
                <Link
                  className="common-btn yellowBtn"
                  target="_blank"
                  href="https://derekopperman-uv.xperiencify.io/eat-the-apple-take-the-stairs-hit-the-hay/https-derekopperman-uvxperiencifyio-eat-the-apple-take-the-stairs-hit-the-hay-/"
                >
                  <button>
                    Apply for Premium Course <HiOutlineArrowRight />
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </section>
        {/* APPLY FOR COURSE */}
        <section id="apply-for-course">
          <div className="container box">
            <div className="row">
              <div>
                <p className="textdesc">
                  You were once a fit(ter) person. You had energy for life. But
                  now...
                </p>
                <p className="textdesc">
                  Nutrition = take out / whatever's in your pantry.
                </p>{" "}
                <p className="textdesc">Exercise is an afterthought.</p>
                <p className="textdesc">
                  Sleep occurs, but doesn't leave you rested or refreshed.
                </p>
                <br></br>
                <p className="textdesc">Welcome to true adulthood.</p>
                <p className="textdesc">Life happens.</p>
                <p className="textdesc">
                  Kids, career, obligations can leave our health sliding down
                  the priorities list.
                </p>
                <p className="textdesc">
                  You may have even tried to start a weight loss or exercise
                  program in earnest, only to find yourself unable to commit to
                  anything long term. All of the sudden you're holding 20 extra
                  pounds, have no energy and no idea of where to begin feeling
                  better.
                </p>
                <p className="textdesc">
                  Enter <b>Eat the Apple, Take the Stairs, Hit the Hay</b> -
                  Weaving wellness through your 'impossible' schedule.
                </p>
                <p className="textdesc">
                  As a busy entrepreneur and father of two, I get how easy it
                  can be to revert back to familiar norms that leave one
                  frustrated with how they look and feel.
                </p>
                <p className="textdesc">
                  Raising kids and performing at work takes something - and
                  often doesn't leave much space for self care when those
                  obligations are finally met.
                </p>
                <p className="textdesc">
                  The good news is that creating healthy habits doesn't take
                  much *extra* time - you've just got to know what to do, when
                  to do it, and a structure to make sure
                </p>
                <p className="textdesc">
                  This program is designed to teach participants:
                </p>
                <ul>
                  <li>
                    The key healthy habits and practices high performing parents
                    employ to maintain their trim waistlines and glowing
                    vitality with ease.
                  </li>
                  <li>
                    How to rewire their brain, manage their environment and find
                    opportunities to 'weave wellness' into their impossible
                    schedules.
                  </li>
                  <li>
                    That health can be rewarding, literally! Watch videos,
                    execute actions and score the points that make this course
                    experiential and{" "}
                    <b>3-4x more impactful than consuming information alone.</b>
                  </li>
                </ul>
                <p className="textdesc">
                  Plus,
                  <b>each participant gets their very own healthy habit box;</b>
                  a customized package of samples and products that accompany
                  the course and move you closer to mission accomplished:
                </p>
                <p className="textdesc">
                  <b>
                    Empower healthy choices on your terms and lose 1-2 inches
                    off of your waistline and feel empowered in eight short
                    weeks!
                  </b>
                </p>
                <p className="textdesc">
                  Finally, a program with busy parents and career-driven
                  professionals in mind.
                </p>
                <Link className="common-btn yellowBtn" href="/contact-us">
                  <button>
                    Apply for course <HiOutlineArrowRight />
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </section>
        {/* PLAN THAT FITS */}
        <section id="expect" className="mobile-spacing-add tablet-spacing-add">
          <div className="container">
            <div className="row">
              <h2 className="main-head mobile-spacing-remove">
                A Plan That Fits Your Life—Not the Other Way Around
              </h2>
            </div>
            <div className="row expect-top">
              <div className="col-lg-6 col-md-12 mobile-spacing-remove">
                <Image
                  src={planFitsLeft}
                  alt="planFitsLeft"
                  title="planFitsLeft"
                  className="img-fluid"
                  unoptimized
                />
              </div>
              <div className="col-lg-6 col-md-12 right mobile-spacing-remove">
                <p className="textdesc">
                  You don’t need to change everything to feel better.<br></br>{" "}
                  This program fits into your real life—helping you focus on
                  what matters, consistently and sustainably.
                </p>
                <div className="icon-list">
                  <p>
                    <span>✅</span>
                    Routines that stick
                  </p>
                  <p className="textdesc">
                    No more starting strong and burning out. Learn how to create
                    habits that work even on your busiest days.
                  </p>
                </div>
                <div className="icon-list top">
                  <p>
                    <span>🥗</span>
                    Nutrition without obsession
                  </p>
                  <p className="textdesc">
                    Fuel your body with simple, satisfying meals. No extremes.
                    No guilt.
                  </p>
                </div>
                <div className="icon-list top">
                  <p>
                    <span>🏃‍♀</span>
                    Movement that fits your lifestyle
                  </p>
                  <p className="textdesc">
                    Whether it’s 10 minutes in your living room or a walk
                    outside, you’ll learn how to stay active without a gym.
                  </p>
                </div>
                <div className="icon-list top">
                  <p>
                    <span>😴</span>
                    Sleep that actually restores you
                  </p>
                  <p className="textdesc">
                    From wind-down routines to better sleep environments, get
                    tools to fall asleep faster and wake up with energy.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* MASTER */}
        <section id="master" className="mobile-spacing-add tablet-spacing-add">
          <div className="container">
            <div className="row">
              <h2 className="main-head mobile-spacing-remove">
                What you'll Master
              </h2>
              <p className="textdesc mobile-spacing-remove">
                This isn't another overwhelming program. It's the step-by-step
                system that takes you from survival mode to thriving—at your own
                pace, with your real life on your way toward{" "}
                <b>
                  Mission Accomplished: Losing one inch or more off your waist
                  in 8 weeks.
                </b>
              </p>
            </div>
            <div className="row row-cols-1 row-cols-sm-3 row-cols-lg-5 g-3 top">
              <div className="col p-2 mobile-spacing-remove">
                <div className="icon-list">
                  <Image
                    src={GoalSetting}
                    alt="Goal-Setting"
                    title="Goal-Setting"
                    className="img-fluid"
                    unoptimized
                  />
                  <h3>Goal Setting</h3>
                  <p className="textdesc">
                    Set clear goals, shift your mindset, and build routines that
                    energize—not drain—you.
                  </p>
                </div>
              </div>
              <div className="col p-2 mobile-spacing-remove">
                <div className="icon-list">
                  <Image
                    src={Nutrition}
                    alt="Nutrition"
                    title="Nutrition"
                    className="img-fluid"
                    unoptimized
                  />
                  <h3>Nutrition</h3>
                  <p className="textdesc">
                    Eat in a way that feels good and supports your life. No
                    diets—just sustainable habits.
                  </p>
                </div>
              </div>
              <div className="col p-2 mobile-spacing-remove">
                <div className="icon-list">
                  <Image
                    src={MoveYourWay}
                    alt="Move-Your-Way"
                    title="Move-Your-Way"
                    className="img-fluid"
                    unoptimized
                  />
                  <h3>Move Your Way</h3>
                  <p className="textdesc">
                    Flexible workouts you can do anywhere, anytime. Minimal
                    equipment or gym needed.
                  </p>
                </div>
              </div>
              <div className="col p-2 mobile-spacing-remove">
                {" "}
                <div className="icon-list">
                  <Image
                    src={ResetYourRest}
                    alt="Reset-Your-Rest"
                    title="Reset-Your-Rest"
                    className="img-fluid"
                    unoptimized
                  />
                  <h3>Reset Your Rest</h3>
                  <p className="textdesc">
                    Improve sleep with simple routines and changes that help you
                    wake up refreshed.
                  </p>
                </div>
              </div>
              <div className="col p-2 mobile-spacing-remove">
                {" "}
                <div className="icon-list">
                  <Image
                    src={StackYourHabits}
                    alt="Stack-Your-Habits"
                    title="Stack-Your-Habits"
                    className="img-fluid"
                    unoptimized
                  />
                  <h3>Score points</h3>
                  <p className="textdesc">
                    Climb the leaderboard, earn your way to mission
                    accomplished.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* SOUNDS */}
        <div id="waiting" className="mobile-spacing-add tablet-spacing-add">
          <div className="container">
            <div className="row">
              <div className="col-lg-6 col-md-12 left mobile-spacing-remove">
                <h2 className="main-head pattern">
                  This isn’t for people chasing perfection. It’s for people
                  ready to feel better
                </h2>
                <p className="textdesc">
                  If This Sounds Like You, You’re in the Right Place
                  <br></br>
                  You’ll feel right at home here if:
                </p>
                <div className="icon-list">
                  <span>✅</span>You’ve tried plans and programs before, but
                  nothing ever stuck for long
                </div>
                <div className="icon-list">
                  <span>✅</span>You’re constantly low on energy and just trying
                  to make it through the day
                </div>
                <div className="icon-list">
                  <span>✅</span>You want a routine that feels good—not one that
                  burns you out
                </div>
                <div className="icon-list">
                  <span>✅</span>You’re done with extremes, quick fixes, or
                  shame-based “health” advice
                </div>
                <div className="icon-list">
                  <span>✅</span> You’re ready for real change that fits your
                  actual lifestyle—not your ideal one
                </div>
              </div>
              <div className="col-lg-6 col-md-12 right mobile-spacing-remove">
                <Image
                  src={SoundsRight}
                  alt="If This Sounds Like You, You’re in the Right Place"
                  title="If This Sounds Like You, You’re in the Right Place"
                  className="img-fluid Reclaim2"
                  unoptimized
                />
              </div>
            </div>
          </div>
        </div>
        {/* MIGHT LOOK AFTER */}
        <section
          id="might-look"
          className="mobile-spacing-add tablet-spacing-add"
        >
          <div className="container">
            <div className="row">
              <h2 className="main-head mobile-spacing-remove">
                How Your Life Might Look After This
              </h2>
              <p className="textdesc mobile-spacing-remove">
                This isn't about chasing perfection—it's about finally feeling
                balanced, capable, and in control of your time, energy, and
                health. After going through this program, here's what real,
                lasting progress might look like:
              </p>
            </div>
            <div className="row expect-top">
              <div className="col-lg-6 col-md-12 mobile-spacing-remove">
                <Image
                  src={HowYourLifeMightLookAfterThis}
                  alt="How Your Life Might Look After This"
                  title="How Your Life Might Look After This"
                  className="img-fluid"
                  unoptimized
                />
              </div>
              <div className="col-lg-6 col-md-12 right mobile-spacing-remove">
                <div className="icon-list">
                  <p>
                    <span>🌤️</span>
                    You Wake Up With More Energy
                  </p>
                  <p className="textdesc">
                    No more dragging yourself through the day. You’ll feel
                    clearer, more present, and ready to take things on—even if
                    life’s still busy.
                  </p>
                </div>
                <div className="icon-list top">
                  <p>
                    <span>🥪</span>
                    Meals Feel Easy And Nourishing
                  </p>
                  <p className="textdesc">
                    You’ll stop overthinking what to eat. No guilt, no
                    obsession—just simple habits that support your mood, focus,
                    and fullness.
                  </p>
                </div>
                <div className="icon-list top">
                  <p>
                    <span>📅</span>
                    Your Days Feel More Organized
                  </p>
                  <p className="textdesc">
                    With routines that give you structure (but still allow for
                    flexibility), you’ll finally feel like you’re leading your
                    day—not reacting to it.
                  </p>
                </div>
                <div className="icon-list top">
                  <p>
                    <span>🌙</span>
                    You Sleep Better, and it Shows
                  </p>
                  <p className="textdesc">
                    Your goals, your pace. We build flexible routines that
                    support your energy, not drain it—even on your busiest days.
                  </p>
                </div>
                <div className="icon-list top">
                  <p>
                    <span>🙌</span>
                    You feel like yourself again
                  </p>
                  <p className="textdesc">
                    Not a “new you.” The real you—the one that’s been buried
                    under stress, fatigue, and unrealistic expectations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* DON’T NEED PERFECT */}
        <div className="container bgimg" id="enroll-now">
          <div className="row">
            <h2 className="main-head pattern">
              You Don’t Need Perfect—Just a Place to Start
            </h2>
            <p className="textdesc">
              You don’t have to commit to everything right now.<br></br> Just
              explore what’s possible when change is realistic and built for
              real life.
            </p>
          </div>
        </div>
        {/* MEET YOUR COACH */}
        <MeetYourCoach />
        {/* ALONE */}
        <section id="alone" className="mobile-spacing-add tablet-spacing-add">
          <div className="container">
            <div className="row">
              <div className="col-md-5 left mobile-spacing-remove">
                <Image
                  src={YouAreNotAloneInThis}
                  alt="You're Not Alone in This"
                  title="You're Not Alone in This"
                  className="img-fluid"
                  unoptimized
                />
              </div>
              <div className="col-md-7 right mobile-spacing-remove">
                <h2 className="main-head pattern">You're Not Alone in This</h2>
                <p className="textdesc">
                  Real change doesn't happen in isolation—and you won't be doing
                  this alone. Join a community of people who are also choosing
                  small, sustainable steps over burnout. Whether you need
                  encouragement, accountability, or just someone who gets
                  it—you'll have access to support that actually helps.
                </p>
                <div className="icon-list">
                  <span>✅</span>Progress check-ins to keep you grounded
                </div>
                <div className="icon-list">
                  <span>✅</span>Optional group chat or private forum (depending
                  on plan)
                </div>
                <div className="icon-list">
                  <span>✅</span>Encouragement without judgment
                </div>
                <Link
                  className="common-btn blackBtn"
                  href="https://derekopperman-uv.xperiencify.io/eat-the-apple-take-the-stairs-hit-the-hay/https-derekopperman-uvxperiencifyio-eat-the-apple-take-the-stairs-hit-the-hay-/"
                  target="_blank"
                >
                  <button>
                    Enroll Now Premium Course <HiArrowRight />
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </section>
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
                    src={HitResetonYourHealth}
                    alt=" Hit Reset on Your Health for Just $3"
                    title=" Hit Reset on Your Health for Just $3"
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
                      <button>Learn More About $3 course</button>
                    </Link>
                  </div>
                </div>
                <div className="col-lg-6 col-md-12 right">
                  <Image
                    src={PrivateCoachingImg}
                    alt="Private Coaching 1-on-1 support for real change that lasts."
                    title="Private Coaching 1-on-1 support for real change that lasts."
                    className="img-fluid"
                    unoptimized
                  />
                  <div className="text">
                    <h2 className="main-head">
                      Private Coaching:<br></br> 1-on-1 Support for Change That
                      Lasts
                    </h2>
                    <p className="textdesc">
                      Ready to go deeper? This is where we get serious about
                      your comeback.
                      <br></br>
                      We’ll build a personalized plan using lab tests, targeted
                      nutrition protocols, and smart habit tracking to fully
                      restore your health and confidence.
                    </p>
                    <Link
                      className="common-btn yellowBtn"
                      href="/services/private-coaching"
                    >
                      <button>Apply for Private Coaching</button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/*SINGLE FAQ */}
        <SingleFaq singlefaqs={singlefaqsData} />
        {/* READY TO RESET? */}
        <div id="ready-to-reset" className="bgimg">
          <div className="container">
            <div className="row">
              <h2 className="main-head pattern mobile-spacing-remove">
                Ready to Feel Like You Again?
              </h2>
              <div className="col-md-6 left mobile-spacing-remove">
                <ul>
                  <li>You don’t need a full life overhaul.</li>
                  <li>
                    Just the right tools, a steady pace, and real support.
                  </li>
                  <li>Feel better—one habit at a time.</li>
                </ul>
                <Link
                  className="common-btn yellowBtn"
                  href="https://calendly.com/lifeup-health/20min?back=1&month=2025-10"
                  target="_blank"
                >
                  <button>
                    <span>✅</span>Join the Program Now
                    <HiArrowRight />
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
              <div className="col-md-6 right mobile-spacing-remove">
                <Image
                  src={ReadyToFeelLikeYouAgain}
                  alt="Ready To Feel Like You Again"
                  title="Ready To Feel Like You Again"
                  className="img-fluid"
                  unoptimized
                />
              </div>
            </div>
          </div>
        </div>
        {/* GET IN TOUCH */}
        <div id="get-in-touch">
          <div className="container">
            <div className="row">
              <div className="col-lg-6 col-md-12 padding-0">
                <Image
                  src={ProfileImage}
                  alt="Profile Image"
                  title="Profile Image"
                  className="img-fluid"
                  unoptimized
                />
              </div>
              <div className="col-lg-6 col-md-12 right">
                <h2 className="main-head pattern mobile-spacing-remove">
                  Get In Touch
                </h2>
                <p className="textdesc">
                  Have a project, collaboration, or inquiry? Let’s connect to
                  explore sustainable energy solutions and opportunities for
                  impactful partnerships.
                </p>
                <form ref={form} onSubmit={sendServiceEmail}>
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
                  <div className="btns">
                    <p>
                      This site is protected by Google reCAPTCHA and the Google
                      Privacy Policy and Terms of Service apply.
                    </p>
                    <button type="submit" className="common-btn yellowBtn">
                      Submit
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default page;
