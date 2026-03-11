"use client";

import { useState, useRef, useEffect } from "react";
import "./style.css";
import Image from "next/image";
import Link from "next/link";
import { HiOutlineArrowRight } from "react-icons/hi";
import MeetYourCoach from "../../common/meetyourcoach";
import MoreCourses from "../../common/morecourses";
import SingleFaq from "../../common/singlefaq";
import HitReset from "../../assests/HitReset.webp";
import MiniCourse from "../../assests/What You’ll Learn from the $3 Mini Course.webp";
import SecretMakingChangeStick from "../../assests/The Secret to Making Change Stick.webp";
import Waiting from "../../assests/The Change You’ve Been Waiting For.webp";
import UptoDateCurriculum from "../../assests/Up-to-Date Curriculum.webp";
import DownloadableTools from "../../assests/Downloadable Tools.webp";
import SimulatedCoachingSessions from "../../assests/Simulated Coaching Sessions.webp";
import SelfPracticePrompts from "../../assests/Self-Practice Prompts.webp";
import { HiArrowRight } from "react-icons/hi";
import RealTransformations from "../../common/realtransformations";
import ReadyToReset from "../../assests/Ready to Reset banner.webp";
import OneTimePayment from "../../assests/One-time-payment.webp";
import InstantAccess from "../../assests/Instant-access.webp";
import LifetimeBenefit from "../../assests/Lifetime-benefit.webp";
import AndrewLoeb from "../../assests/Andrew Loeb B&A.webp";
import JennC from "../../assests/Jenn C B&A squat.webp";
import AndrewClark from "../../assests/Andrew Clark B&A.webp";
import AGPOSTURE from "../../assests/AG POSTURE B&A.webp";
import MattMatruski from "../../assests/Matt Matruski B&A squat.webp";
import DanHahn from "../../assests/Dan Hahn shoulder mobility B&A.webp";
import { FaMinus, FaPlus } from "react-icons/fa";
const page = () => {
  const [openIndex1, setOpenIndex1] = useState(0);
  const [openIndex2, setOpenIndex2] = useState(null);

  const contentRefs1 = useRef([]);
  const contentRefs2 = useRef([]);

  const toggle1 = (index) => {
    setOpenIndex1(openIndex1 === index ? null : index);
  };

  const toggle2 = (index) => {
    setOpenIndex2(openIndex2 === index ? null : index);
  };

  useEffect(() => {
    contentRefs1.current.forEach((ref, idx) => {
      if (ref) {
        ref.style.maxHeight =
          openIndex1 === idx ? `${ref.scrollHeight}px` : "0px";
      }
    });
  }, [openIndex1]);

  useEffect(() => {
    contentRefs2.current.forEach((ref, idx) => {
      if (ref) {
        ref.style.maxHeight =
          openIndex2 === idx ? `${ref.scrollHeight}px` : "0px";
      }
    });
  }, [openIndex2]);

  const faqs = [
    {
      question: "Module 1: Introduction to $3 Mini Course",
      answer: (
        <>
          The purpose and structure of the course<br></br>
          How to set realistic goals without pressure<br></br>
          The mindset shift that makes change sustainable<br></br>
          Tips to stay consistent and avoid overwhelm
        </>
      ),
    },
    {
      question: "Module 2: Nutrition That Fuels",
      answer: "Learn how to fuel your body with simple, balanced nutrition.",
    },
    {
      question: "Module 3: Move with Purpose",
      answer:
        "Gentle routines that build strength and mobility with intention.",
    },
    {
      question: "Module 4: Build Lasting Habits",
      answer: "Tools to help you build and stick to healthy habits long-term.",
    },
    {
      question: "Module 5: Create Your Personal Reset Plan",
      answer: "Make a reset plan that fits your goals and lifestyle.",
    },
  ];

  const faqs2 = [
    {
      question: "Module 6: Mastering Cravings & Emotional Eating",
      answer: "Tools to help you build and stick to healthy habits long-term.",
    },
    {
      question: "Module 7: Sleep, Stress & Recovery",
      answer: "Make a reset plan that fits your goals and lifestyle.",
    },
    {
      question: "Module 8: Real-Life Meal Planning",
      answer: "How to continue making progress beyond the mini course.",
    },
    {
      question: "Module 9: Hydration & Digestion Reset",
      answer: "How to continue making progress beyond the mini course.",
    },
    {
      question: "Module 10: Keep the Momentum Going",
      answer: "How to continue making progress beyond the mini course.",
    },
  ];
  const singlefaqsData = [
    {
      question: "Is this really just $3? What's the catch?",
      answer:
        "Yes, it's genuinely just $3. There are no hidden fees, subscriptions, or upsells inside the course. We believe real wellness should be accessible—and this is our way of helping more people get started.",
    },
    {
      question: "How long is the course?",
      answer: "Just 3 days - you'll start racking up victories from day one. ",
    },
    {
      question: "How much time does this actually take?",
      answer:
        "Each day requires just 5-20 minutes. You can complete the lessons on your phone, while kids are napping, or whenever you have a few quiet minutes.",
    },
    {
      question: "What if I've tried everything and nothing sticks?",
      answer:
        "This course is specifically designed for people who feel like they've failed before. We focus on micro-habits and mindset shifts that work even when motivation is low and life is chaotic.You'll have three simple habits you can continue on your own, plus the confidence to build from there. If you're regularly implementing these habits and still need more support, we offer additional programs, that offer even greater outcomes!",
    },
  ];
  return (
    <>
      <div id="mini-course" className="page-top-spacing">
        {/* BANNER */}
        <div className="container" id="banner">
          <div className="row">
            <div className="col-lg-6 col-md-12 left">
              <h1 className="main-head pattern">
                Hit Reset on Your Health for Just $3
              </h1>
              <p className="textdesc">
                A Mini Course for Real Life. Real Change.
              </p>
              <p className="textdesc bold">
                This isn’t a cleanse, a diet, or a bootcamp. It’s a reset
                button—for your energy, your body, and your mindset.
              </p>
              <ul>
                <li>
                  <span>✅</span>Feel better fast
                </li>
                <li>
                  <span>✅</span>No guilt, no calorie counting
                </li>
                <li>
                  <span>✅</span>Simple steps that actually fit your life
                </li>
              </ul>
              <Link
                className="common-btn blackBtn"
                href="https://derekopperman-uv.xperiencify.io/three-day-mini-course/order/"
                target="_blank"
              >
                <button>
                  <span>✅</span>Get Instant Access for $3{" "}
                  <HiOutlineArrowRight />
                </button>
              </Link>
            </div>
            <div className="col-lg-6 col-md-12 right">
              <Image
                src={HitReset}
                alt="Hit Reset on Your Health for Just $3"
                title="Hit Reset on Your Health for Just $3"
                className="img-fluid Reclaim2"
                unoptimized
              />
            </div>
          </div>
        </div>
        {/* YOU’LL LEARN */}
        <div id="learn" className="mobile-spacing-add tablet-spacing-add">
          <div className="container">
            <div className="row">
              <h2 className="main-head pattern mobile-spacing-remove">
                What You’ll Learn from the $3 Mini Course
              </h2>
              <p className="textdesc mobile-spacing-remove">
                This isn’t just theory—it’s a hands-on reset built to help you
                feel better, think clearer, and take control of your health in
                ways that actually last.
              </p>
              <p className="textdesc mobile-spacing-remove">
                By the end of this course, you’ll be able to:
              </p>
            </div>
            <div className="row learn-top">
              <div className="col-lg-5 col-md-12 left mobile-spacing-remove">
                <Image
                  src={MiniCourse}
                  alt="What You’ll Learn from the $3 Mini Course"
                  title="What You’ll Learn from the $3 Mini Course"
                  className="img-fluid Reclaim2"
                  unoptimized
                />
              </div>
              <div className="col-lg-7 col-md-12 right mobile-spacing-remove">
                <div className="icon-list">
                  <div className="head">
                    <span>✅</span>Master the Pre-Meal Power Move
                  </div>
                  <div className="textdesc">
                    Learn how one simple fiber-rich choice before meals
                    naturally curbs overeating and boosts satisfaction.
                  </div>
                </div>
                <div className="icon-list top">
                  <div className="head">
                    <span>✅</span>Unlock Your Fat-Burning Secret Weapon
                  </div>
                  <div className="textdesc">
                    Discover N.E.A.T.— the effortless calorie burn hiding in
                    everyday movement (no gym required).
                  </div>
                </div>
                <div className="icon-list top">
                  <div className="head">
                    <span>✅</span>Find Your Sleep Sweet Spot
                  </div>
                  <div className="textdesc">
                    Uncover the 30-minute secret that transforms tomorrow's
                    energy before you even wake up.
                  </div>
                </div>
                <div className="icon-list top">
                  <div className="head">
                    <span>✅</span>Build Momentum That Actually Lasts
                  </div>
                  <div className="textdesc">
                    Learn the mindset shift that turns "another failed attempt"
                    into sustainable wins—even with your chaotic schedule.
                  </div>
                </div>
                <div className="icon-list top">
                  <div className="head">
                    <span>✅</span>Create Your Personal Action Plan
                  </div>
                  <div className="textdesc">
                    Leave with three simple habits that stack together for real
                    results you can feel in days, not months.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* CURRICULUM */}
        <div id="curriculum" className="mobile-spacing-add tablet-spacing-add">
          <div className="container">
            <div className="row">
              <h2 className="main-head pattern mobile-spacing-remove">
                A Look Inside the Curriculum
              </h2>
              <p className="textdesc mobile-spacing-remove">
                This isn’t about overwhelming you with information. It’s about
                empowering you with exactly what you need to feel better fast.
                Here's what each day delivers:
              </p>
            </div>
            {/* <div className="row curriculum-top">
              <div className="col-lg-6 col-md-12 left mobile-spacing-remove">
                <div className="faq-list">
                  {faqs.map((faq, index) => (
                    <div
                      className={`faq-item ${
                        openIndex1 === index ? "active" : ""
                      }`}
                      key={`faq1-${index}`}
                    >
                      <button
                        className="faq-question"
                        onClick={() => toggle1(index)}
                      >
                        {faq.question}
                        <span className="icon">
                          {openIndex1 === index ? <FaMinus /> : <FaPlus />}
                        </span>
                      </button>
                      <div
                        className="faq-answer"
                        ref={(el) => (contentRefs1.current[index] = el)}
                      >
                        <p>{faq.answer}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="col-lg-6 col-md-12 right">
                <div className="faq-list">
                  {faqs2.map((faq, index) => (
                    <div
                      className={`faq-item ${
                        openIndex2 === index ? "active" : ""
                      }`}
                      key={`faq2-${index}`}
                    >
                      <button
                        className="faq-question"
                        onClick={() => toggle2(index)}
                      >
                        {faq.question}
                        <span className="icon">
                          {openIndex2 === index ? <FaMinus /> : <FaPlus />}
                        </span>
                      </button>
                      <div
                        className="faq-answer"
                        ref={(el) => (contentRefs2.current[index] = el)}
                      >
                        <p>{faq.answer}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div> */}

            <div className="row curriculum-top">
              <div className="col-lg-7 col-md-12 left">
                <h2 className="main-head pattern mobile-spacing-remove">
                  Introduction to $3 Mini Course...The Secret to Making Change
                  Stick
                </h2>
                <p className="textdesc">
                  Discover the mindset shift that transforms "another failed
                  attempt" into lasting success - plus how to set goals that
                  actually work with your chaotic life.
                </p>
                <div className="icon-list">
                  <div className="head">
                    <span>✅</span>Day One: Eat Smart, Feel Full
                  </div>
                  <div className="textdesc">
                    Make one simple choice before your main meal to naturally
                    curb overeating!
                  </div>
                </div>
                <div className="icon-list top">
                  <div className="head">
                    <span>✅</span>Day Two: Move More, Stress Less
                  </div>
                  <div className="textdesc">
                    Tap into fat-burning power — your secret weapon for (almost)
                    effortless calorie burn!
                  </div>
                </div>
                <div className="icon-list top">
                  <div className="head">
                    <span>✅</span>Day Three: Rest and Reset
                  </div>
                  <div className="textdesc">
                    Unlock the 30-minute secret that transforms tomorrow's
                    energy before you even wake up!
                  </div>
                </div>
                <div className="textdesc top-text">
                  Substitute Complete the course and get rewarded for achieving.
                  <b className="mission-accomplished">Mission Accomplished!</b>
                </div>
                <div className="textdesc top-text">
                  Redeem your gifts, glory and a special invitation just for our
                  high performers...
                </div>
                <Link
                  className="common-btn blackBtn"
                  href="https://derekopperman-uv.xperiencify.io/three-day-mini-course/order/"
                  target="_blank"
                >
                  <button>
                    Try It Risk-Free for $3
                    <HiOutlineArrowRight />
                  </button>
                </Link>
              </div>
              <div className="col-lg-5 col-md-12 padding-0">
                <Image
                  src={SecretMakingChangeStick}
                  alt="The Secret to Making Change Stick"
                  title="The Secret to Making Change Stick"
                  className="img-fluid Secret-Making-Change-Stick"
                  unoptimized
                />
              </div>
            </div>
          </div>
        </div>
        {/*PHILOSOPHY BEHIND THE COURSE */}
        <div id="philosophy">
          <div className="container">
            <div className="row">
              <div className="col-lg-6 col-md-12 left">
                <div className="">
                  <h2 className="main-head pattern">
                    Philosophy <span className="pattern-word">Behind</span> The
                    Course
                  </h2>
                  <p className="textdesc reset">
                    A Reset That Respects Real Life
                  </p>
                  <p className="textdesc">
                    We believe wellness should feel empowering—not like another
                    item on your impossible to-do list. This course is grounded
                    in real-life habits that work with your chaos, not against
                    it. Instead of counting calories or chasing perfection,
                    you'll build self-trust, consistency, and energy through
                    three simple actions that take minutes, not hours. It's
                    designed for busy parents who want real results without
                    adding more pressure to their already full plates.
                  </p>
                </div>
              </div>
              <div className="col-lg-6 col-md-12 mobile-spacing-remove">
                <div className="right">
                  <h2 className="main-head pattern">
                    Benefits of the $3 Mini{" "}
                    <span className="pattern-word">Course</span>
                  </h2>
                  <div className="icon-list">
                    <div className="main-head">🔄 Reset Without the Rules</div>
                    <p className="textdesc">
                      No meal prep marathons. No calorie tracking apps. Just
                      three simple habits that slide into your existing routine.
                    </p>
                  </div>
                  <div className="icon-list">
                    <div className="main-head">🌟 Feel Better—Fast</div>
                    <p className="textdesc">
                      Notice real changes in your energy and mood within
                      days—without turning your life upside down.
                    </p>
                  </div>
                  <div className="icon-list">
                    <div className="main-head">
                      🧘‍♀ Break the All-or-Nothing Cycle
                    </div>
                    <p className="textdesc">
                      Stop the Monday morning restarts. Learn to build momentum
                      that actually sticks, even on chaotic days.
                    </p>
                  </div>
                  <div className="icon-list">
                    <div className="main-head">💪 Reclaim Your Confidence</div>
                    <p className="textdesc">
                      Reconnect with your body's signals and make choices from
                      strength, not desperation or guilt.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* WAITING */}
        <div id="waiting" className="mobile-spacing-add tablet-spacing-add">
          <div className="container">
            <div className="row">
              <div className="col-lg-6 col-md-12 left mobile-spacing-remove">
                <h2 className="main-head pattern">
                  The Change You’ve Been Waiting For
                </h2>
                <div className="icon-list">
                  <span>✅</span>A clear, simple plan you can start right now
                  with no overwhelm
                </div>
                <div className="icon-list">
                  <span>✅</span>More natural energy and mental clarity (without
                  another cup of coffee)
                </div>
                <div className="icon-list">
                  <span>✅</span>A renewed sense of momentum, control, and
                  self-trust
                </div>
                <div className="icon-list">
                  <span>✅</span>Tools to help you stay consistent—even on your
                  most chaotic days
                </div>
                <div className="icon-list">
                  <span>✅</span> A calmer relationship with food, movement, and
                  your body
                </div>
                <div className="icon-list">
                  <span>✅</span> Micro-habits that fit into real life - not
                  some perfect fantasy schedule
                </div>
                <div className="icon-list">
                  <span>✅</span> Motivation that comes from feeling good - not
                  guilt or shame
                </div>
                <div className="icon-list">
                  <span>✅</span> Confidence to keep going - long after the
                  course ends
                </div>
                <Link
                  className="common-btn blackBtn"
                  href="https://derekopperman-uv.xperiencify.io/three-day-mini-course/order/"
                  target="_blank"
                >
                  <button>
                    Get Your First Win Today - Just $3
                    <HiOutlineArrowRight />
                  </button>
                </Link>
              </div>
              <div className="col-lg-6 col-md-12 right mobile-spacing-remove">
                <Image
                  src={Waiting}
                  alt="The Change You’ve Been Waiting For"
                  title="The Change You’ve Been Waiting For"
                  className="img-fluid Reclaim2"
                  unoptimized
                />
              </div>
            </div>
          </div>
        </div>
        {/* MAKES WAITING */}
        <section
          id="makes-waiting"
          className="mobile-spacing-add tablet-spacing-add"
        >
          <div className="container">
            <div className="row">
              <h2 className="main-head pattern mobile-spacing-remove">
                What Makes This $3 Mini Course So Effective
              </h2>
              <p className="textdesc mobile-spacing-remove">
                This course focuses on real habits that work in everyday life.
                Backed by science, it's designed to help you feel better
                fast—with zero overwhelm.
              </p>
            </div>
            <div className="row top-spacing">
              <div className="col-lg-3 col-md-6 mobile-spacing-remove">
                <div className="icon-list">
                  <div className="icon">
                    <Image
                      src={UptoDateCurriculum}
                      alt="Up-to-Date Curriculum"
                      title="Up-to-Date Curriculum"
                      className="img-fluid Reclaim2"
                      unoptimized
                    />
                  </div>
                  <h3>Proven, Simple System</h3>
                  <p className="textdesc">
                    No trends or gimmicks—just the three foundational habits
                    that actually move the needle on energy and confidence.
                  </p>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 mobile-spacing-remove">
                <div className="icon-list">
                  <div className="icon">
                    <Image
                      src={DownloadableTools}
                      alt="Downloadable Tools"
                      title="Downloadable Tools"
                      className="img-fluid Reclaim2"
                      unoptimized
                    />
                  </div>
                  <h3>Built-In Accountability</h3>
                  <p className="textdesc">
                    Track your wins with simple check-ins and reflection prompts
                    that keep you motivated (without adding pressure).
                  </p>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 mobile-spacing-remove">
                <div className="icon-list">
                  <div className="icon">
                    <Image
                      src={SimulatedCoachingSessions}
                      alt="Simulated Coaching Sessions"
                      title="Simulated Coaching Sessions"
                      className="img-fluid Reclaim2"
                      unoptimized
                    />
                  </div>
                  <h3>Ridiculously Affordable</h3>
                  <p className="textdesc">
                    Just $3—less than your daily coffee - because real change
                    shouldn't break the bank.
                  </p>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 mobile-spacing-remove">
                <div className="icon-list">
                  <div className="icon">
                    <Image
                      src={SelfPracticePrompts}
                      alt="Self-Practice Prompts"
                      title="Self-Practice Prompts"
                      className="img-fluid Reclaim2"
                      unoptimized
                    />
                  </div>
                  <h3>Fits Your Life</h3>
                  <p className="textdesc">
                    Complete it online, on your phone, whenever you have 5-15
                    minutes—perfect for parents on the go.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* ENROLL NOW */}
        <div className="container bgimg" id="enroll-now">
          <div className="row">
            <h2 className="main-head pattern">
              Ready to Feel Like Yourself Again? Start Now
            </h2>
            <p className="textdesc">
              Your $3 reset begins today—feel the difference in 3 days, not 3
              months. No prep, no stress—just real wins you can build on.
            </p>
            <ul>
              <li>
                <span>💸</span>Only $3
              </li>
              <li>
                <span> 🕐</span>Instant Access
              </li>
              <li>
                <span> 💬</span>Guided by Expert Support
              </li>
            </ul>
            <Link
              className="common-btn blackBtn"
              href="https://derekopperman-uv.xperiencify.io/three-day-mini-course/order/"
              target="_blank"
            >
              <button>
                Enroll Now for Just $3 <HiArrowRight />
              </button>
            </Link>
          </div>
        </div>
        {/* REAL PEOPLE REAL TRANSFORMATIONS */}
        <div
          id="real-people-real-transformations"
          className="mobile-spacing-add tablet-spacing-add"
        >
          <div className="container">
            <div className="row">
              <h2 className="main-head pattern">
                Real People, Real Transformations
              </h2>
            </div>
            <div className="row all-before-after">
              <div className="col-md-4 left">
                <div className="name">
                  <p>LifeUP Health Transfromation</p>
                  <p>8 Weeks</p>
                </div>
                <Image
                  src={AndrewLoeb}
                  alt="Andrew Loeb B&A"
                  title="Andrew Loeb B&A"
                  className="img-fluid"
                  unoptimized
                />
                <div className="beforeafter">
                  <span>Before</span>
                  <span>after</span>
                </div>
              </div>
              <div className="col-md-4 middle">
                <div className="name">
                  <p>LifeUP Health Transfromation</p>
                  <p>12 Weeks</p>
                </div>
                <Image
                  src={DanHahn}
                  alt="Dan Hahn shoulder mobility B&A"
                  title="Dan Hahn shoulder mobility B&A"
                  className="img-fluid"
                  unoptimized
                />
                <div className="beforeafter">
                  <span>Before</span>
                  <span>after</span>
                </div>
              </div>
              <div className="col-md-4 right">
                <div className="name">
                  <p>LifeUP Health Transfromation</p>
                  <p>10 Weeks</p>
                </div>
                <Image
                  src={JennC}
                  alt="Jenn C B&A squat"
                  title="Jenn C B&A squat"
                  className="img-fluid"
                  unoptimized
                />
                <div className="beforeafter">
                  <span>Before</span>
                  <span>after</span>
                </div>
              </div>
            </div>
            <div className="row all-before-after">
              <div className="col-md-4 left">
                <div className="name">
                  <p>LifeUP Health Transfromation</p>
                  <p>8 Weeks</p>
                </div>
                <Image
                  src={AndrewClark}
                  alt="Andrew Clark B&A"
                  title="Andrew Clark B&A"
                  className="img-fluid"
                  unoptimized
                />
                <div className="beforeafter">
                  <span>Before</span>
                  <span>after</span>
                </div>
              </div>
              <div className="col-md-4 middle">
                <div className="name">
                  <p>LifeUP Health Transfromation</p>
                  <p>12 Weeks</p>
                </div>
                <Image
                  src={AGPOSTURE}
                  alt="AG POSTURE B&A"
                  title="AG POSTURE B&A"
                  className="img-fluid"
                  unoptimized
                />
                <div className="beforeafter">
                  <span>Before</span>
                  <span>after</span>
                </div>
              </div>
              <div className="col-md-4 right">
                <div className="name">
                  <p>LifeUP Health Transfromation</p>
                  <p>10 Weeks</p>
                </div>
                <Image
                  src={MattMatruski}
                  alt="Matt Matruski B&A squat"
                  title="Matt Matruski B&A squat"
                  className="img-fluid"
                  unoptimized
                />
                <div className="beforeafter">
                  <span>Before</span>
                  <span>after</span>
                </div>
              </div>
            </div>
            <Link
              className="common-btn yellowBtn"
              href="https://calendly.com/lifeup-health"
              target="_blank"
            >
              <button>Book An Appointment</button>
            </Link>
          </div>
        </div>
        {/* MEET YOUR COACH */}
        <MeetYourCoach />
        {/* SINGLE FAQ */}
        <SingleFaq singlefaqs={singlefaqsData} />
        {/* MORE COURSES */}
        <MoreCourses />
        {/* READY TO RESET? */}
        <div className="container">
          <div className="ready-to-reset bgimg">
            <div className="row">
              <h2 className="main-head pattern">Ready to Reset?</h2>
              <div className="col-md-6 left">
                <p className="textdesc">
                  For just $3, you get immediate access to:
                </p>
                <ul>
                  <li>
                    Expert-guided lessons that fit into 20 minutes or less
                  </li>
                  <li>
                    Real-life strategies that work with your chaos, not against
                    it
                  </li>
                  <li>Tools that actually stick—even on your worst days</li>
                  <li>A clear path forward that builds on itself</li>
                </ul>
                <Link
                  className="common-btn yellowBtn"
                  href="https://derekopperman-uv.xperiencify.io/three-day-mini-course/order/"
                  target="_blank"
                >
                  <button>
                    <span>✅</span>Start Small - Begin Your Reset for $3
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
              <div className="col-md-6 right">
                <Image
                  src={ReadyToReset}
                  alt="ReadyToReset"
                  title="ReadyToReset"
                  className="img-fluid"
                  unoptimized
                />
              </div>
            </div>
          </div>
        </div>
        {/* CTA */}
        <div className="container bgimg" id="enroll-now">
          <div className="row">
            <h2 className="main-head pattern">
              Ready to Feel Like Yourself Again? Start Now
            </h2>
            <p className="textdesc">
              Your $3 reset begins today—feel the difference in 3 days, not 3
              months. No prep, no stress—just real wins you can build on.
            </p>
            <ul>
              <li>
                <span>💸</span>Only $3
              </li>
              <li>
                <span> 🕐</span>Instant Access
              </li>
              <li>
                <span> 💬</span>Guided by Expert Support
              </li>
            </ul>
            <Link
              className="common-btn blackBtn"
              href="https://calendly.com/lifeup-health/20min?back=1&month=2025-10"
              target="_blank"
            >
              <button>
                Book Your Free Appointment Now <HiArrowRight />
              </button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default page;
