"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Slider from "react-slick";
import { HiOutlineArrowRight } from "react-icons/hi";
import { FaPlay } from "react-icons/fa";
import { FaCircleCheck } from "react-icons/fa6";
import { FaCheck } from "react-icons/fa6";
import { BsYoutube } from "react-icons/bs";
import SalesBanner from "../assests/sales-banner.webp";
import fivestar from "../assests/five-star.png";
import benefits3 from "../assests/Step-by-step exercise videos.webp";
import benefits2 from "../assests/Daily coaching messages.jpeg";
import benefits1 from "../assests/Weekly accountability check-ins.png";
import benefits4 from "../assests/Private Coaching.webp";
import benefits5 from "../assests/Progress Picture Protocol.webp";
import sounds from "../assests/If This Sounds Like You.webp";
import whyLifeup from "../assests/why-lifeup.webp";
import LimitedOffer from "../assests/Limited Offer.jpg";
// import video from "../assests/video.mp4";
import "./style.css";
const page = () => {
  // EXACT target: 28 Feb 2026, 12:00 AM
  const TARGET_TIME = new Date(2026, 1, 28, 0, 0, 0).getTime();
  const [open, setOpen] = useState(false);

  // (Month is 0-based → Jan = 0)

  const [time, setTime] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });
  // for countdown timer
  useEffect(() => {
    const updateTimer = () => {
      const now = new Date().getTime();
      let diff = TARGET_TIME - now;

      if (diff <= 0) {
        setTime({
          days: "00",
          hours: "00",
          minutes: "00",
          seconds: "00",
        });
        return;
      }

      const totalSeconds = Math.floor(diff / 1000);

      const days = Math.floor(totalSeconds / (3600 * 24));
      const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      setTime({
        days: String(days).padStart(2, "0"),
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
      });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, []);

  // 🔒 Disable background scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [open]);

  // Slider settings
  const settings1 = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    responsive: [
      {
        breakpoint: 992, // tablet
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768, // mobile
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <>
      <div id="sales-page">
        {/* SALES HEADER */}
        <section id="sales-header">
          <div className="container">
            <div className="row">
              <div className="col-lg-9 col-md-12 remove-spacing ">
                <h1 className="main-head">
                  Over 80% off for the month of February!
                </h1>
              </div>
              <div className="col-lg-3 col-md-12 remove-spacing all-funfact">
                <div className="funfact">
                  <h3>{time.days}</h3>
                  <p>Days</p>
                </div>

                <div className="funfact">
                  <h3>{time.hours}</h3>
                  <p>Hours</p>
                </div>

                <div className="funfact">
                  <h3>{time.minutes}</h3>
                  <p>Minutes</p>
                </div>

                <div className="funfact">
                  <h3>{time.seconds}</h3>
                  <p>Seconds</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* BANNER */}
        <section id="sales-banner">
          <div className="container remove-spacing">
            <div className="row">
              <div className="col-lg-7 col-md-12 left mobile-spacing-remove">
                <h2>
                  Get <span>stronger</span>,<br></br> drop a pant size<br></br>{" "}
                  and have your partner say <span>"Wow!"</span>
                  <br></br> in just <span>5-12</span> minutes per day with no
                  gym membership.
                </h2>
                <Link className="common-btn yellowBtn" href="#">
                  <button>
                    <span>✅</span>Yes! I want immediate access for $47{" "}
                    <HiOutlineArrowRight />
                  </button>
                </Link>
              </div>
              <div className="col-lg-5 col-md-12 right mobile-spacing-remove">
                <div className="video-thumb" onClick={() => setOpen(true)}>
                  <Image
                    src={SalesBanner}
                    alt="Sales Banner"
                    title="Sales Banner"
                    className="img-fluid SalesBanner"
                    unoptimized
                  />
                  <span className="play-icon">
                    <BsYoutube />
                  </span>
                </div>
              </div>

              {/* Video Popup */}
              {open && (
                <div
                  className="video-overlay"
                  onClick={() => setOpen(false)} // 👈 outside click
                >
                  <div
                    className="video-modal"
                    onClick={(e) => e.stopPropagation()} // 👈 prevent inside click
                  >
                    <button
                      className="close-btn"
                      onClick={() => setOpen(false)}
                    >
                      ✕
                    </button>

                    <div className="video-wrapper">
                      <iframe
                        src="https://www.youtube.com/embed/K6W8YYvEflw?autoplay=1"
                        title="YouTube video player"
                        frameBorder="0"
                        allow="autoplay; encrypted-media; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
          <div className="container trusted">
            <div className="row">
              <div className="banner-bottom">
                <p>
                  ⭐⭐⭐ Trusted by hundreds of{" "}
                  <span className="bold">
                    busy dads across the United States
                  </span>{" "}
                  who wanted to get their body back with a clear{" "}
                  <span className="bold">step-by-step </span> process just like
                  you…all for <span className="stroke-through">$247</span>{" "}
                  <span className="bold">$47</span>
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* REAL PEOPLE. REAL TRANSFORMATIONS */}
        <section id="real-people" className="bgimg">
          <div className="container">
            <div className="row">
              <h2 className="main-head pattern remove-spacing ">
                Real Dads. Real <span>Results</span>
              </h2>
            </div>
            <div className="row">
              <Slider {...settings1} className="remove-spacing">
                {/* Slide 1 */}
                <div className="box">
                  <h6 className="main-head">Andrew</h6>
                  <Image
                    src={fivestar}
                    alt="five-star"
                    title="five-star"
                  ></Image>
                  <p className="textdesc">
                    Through Derek's guidance, I now find joy in moving six times
                    a week, something I never thought possible. The challenge
                    also pushed me to go 100 days alcohol-free, and as a result,
                    I'm experiencing more energy, focus, and drive than ever
                    before. My confidence in life has grown tremendously which
                    has positively impacted my business and personal
                    relationships.
                  </p>
                </div>
                <div className="box">
                  <h6 className="main-head">Sean </h6>
                  <Image
                    src={fivestar}
                    alt="five-star"
                    title="five-star"
                  ></Image>
                  <p className="textdesc">
                    Derek has coached me through frequent special events,
                    TRAVELING and dealing with disrupted routines, tailgating
                    strategies, a very stressful cross-country move, my
                    obsession with eating out... pretty much anything life can
                    throw at you! He is empathetic and attentive to both your
                    physical and mental needs...
                  </p>
                </div>
                <div className="box">
                  <h6 className="main-head">Edwin U.</h6>
                  <Image
                    src={fivestar}
                    alt="five-star"
                    title="five-star"
                  ></Image>
                  <p className="textdesc">
                    Prior to LifeUP, I found myself falling in and out of
                    different coaching programs. causing my weight to yo-yo
                    constantly. I was frustrated because I wouldn't see the
                    results I wanted despite my efforts. I felt hopeless.
                  </p>
                </div>
              </Slider>
            </div>
          </div>
        </section>
        {/* HERE’S WHAT YOU GET INSIDE... */}
        <section id="get-inside" className="bgimg">
          <div className="container">
            <div className="row">
              <h2 className="main-head pattern">
                Here’s <span>What You</span> Get Inside...
              </h2>
            </div>
            <div className="row get-inside-box">
              <div className="left">
                <FaCircleCheck />
              </div>
              <div className="right">
                <h3>Step-by-step exercise videos</h3>
                <p>Perform each movement safely and effectively.</p>
              </div>
            </div>
            <div className="row get-inside-box black">
              <div className="left">
                <FaCircleCheck />
              </div>
              <div className="right">
                <h3>Daily coaching messages</h3>
                <p>Impossible-to-quit motivation—sent directly to you.</p>
              </div>
            </div>
            <div className="row get-inside-box">
              <div className="left">
                <FaCircleCheck />
              </div>
              <div className="right">
                <h3>Weekly accountability check-ins</h3>
                <p>
                  Fail-proof forms shared with a live coach who actually
                  supports you.
                </p>
              </div>
            </div>
            <div className="row get-inside-box black">
              <div className="left">
                <FaCircleCheck />
              </div>
              <div className="right">
                <h3>Habit Tracking System</h3>
                <p>
                  Hit the dopamine button daily with small wins that stack into
                  massive momentum.
                </p>
              </div>
            </div>
            <div className="row get-inside-box">
              <div className="left">
                <FaCircleCheck />
              </div>
              <div className="right">
                <h3>Progress Picture Protocol</h3>
                <p>
                  Watch your pant size drop and condence rise—visually,
                  undeniably.
                </p>
              </div>
            </div>
            <div className="row">
              <Link
                className="common-btn yellowBtn"
                href="/services/mini-course"
              >
                <button>
                  <span>✅</span>Yes! I want immediate access for $47
                  <HiOutlineArrowRight />
                </button>
              </Link>
            </div>
            <div className="row secure-checkout">
              <p>🔒 Secure checkout • Instant access</p>
            </div>
          </div>
        </section>
        {/* BREAKDOWN OF FEATURES & BENEFITS */}
        <section id="features-benefits" className="bgimg">
          <div className="container">
            <div className="row">
              <h2 className="main-head pattern">
                You’re Just One <span>Click Away</span> From….
              </h2>
            </div>
            <div className="row box">
              <div className="container">
                <div className="row">
                  <div className="col-md-7 left remove-spacing">
                    <h3>
                      01. Step-by-step <span>exercise videos</span>
                    </h3>
                    <p className="textdesc">
                      Stop guessing how to perform exercises correctly. Get
                      clear, professional video demonstrations that show you
                      exactly how to do each movement safely and
                      effectively.{" "}
                    </p>{" "}
                    <p className="textdesc">
                      You'll avoid injury, build strength faster, and get
                      maximum results from every single rep—no gym required,
                      just you and your commitment.{" "}
                    </p>
                    <Link className="common-btn yellowBtn" href="#">
                      <button>
                        <span>👉</span> Perfect for dads who want to train smart
                        and avoid injuries
                      </button>
                    </Link>
                  </div>
                  <div className="col-md-5 right remove-spacing">
                    <Image
                      src={benefits1}
                      alt="Step-by-step exercise videos"
                      title="Step-by-step exercise videos"
                      className="img-fluid"
                      unoptimized
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="row box">
              <div className="container">
                <div className="row">
                  <div className="col-md-7 left remove-spacing">
                    <h3>
                      02. <span>Daily</span> coaching messages
                    </h3>
                    <p className="textdesc">
                      Stop guessing how to perform exercises correctly. Get
                      clear, professional video demonstrations that show you
                      exactly how to do each movement safely and
                      effectively.{" "}
                    </p>{" "}
                    <p className="textdesc">
                      You'll avoid injury, build strength faster, and get
                      maximum results from every single rep—no gym required,
                      just you and your commitment.{" "}
                    </p>
                    <Link className="common-btn yellowBtn" href="#">
                      <button>
                        <span>👉</span> Removes the mental battle of staying
                        consistent
                      </button>
                    </Link>
                  </div>
                  <div className="col-md-5 right remove-spacing">
                    <Image
                      src={benefits2}
                      alt="Daily coaching messages"
                      title="Daily coaching messages"
                      className="img-fluid"
                      unoptimized
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="row box">
              <div className="container">
                <div className="row">
                  <div className="col-md-7 left remove-spacing">
                    <h3>
                      03. Weekly <span>accountability check-ins</span>
                    </h3>
                    <p className="textdesc">
                      Stop guessing how to perform exercises correctly. Get
                      clear, professional video demonstrations that show you
                      exactly how to do each movement safely and
                      effectively.{" "}
                    </p>{" "}
                    <p className="textdesc">
                      You'll avoid injury, build strength faster, and get
                      maximum results from every single rep—no gym required,
                      just you and your commitment.{" "}
                    </p>
                    <Link className="common-btn yellowBtn" href="#">
                      <button>
                        <span>👉</span> Perfect if you've struggled with
                        follow-through in the past
                      </button>
                    </Link>
                  </div>
                  <div className="col-md-5 right remove-spacing">
                    <Image
                      src={benefits3}
                      alt="Weekly accountability check-ins"
                      title="Weekly accountability check-ins"
                      className="img-fluid"
                      unoptimized
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="row box">
              <div className="container">
                <div className="row">
                  <div className="col-md-7 left remove-spacing">
                    <h3>
                      04. <span>Habit Tracking </span>System
                    </h3>
                    <p className="textdesc">
                      Stop guessing how to perform exercises correctly. Get
                      clear, professional video demonstrations that show you
                      exactly how to do each movement safely and
                      effectively.{" "}
                    </p>{" "}
                    <p className="textdesc">
                      You'll avoid injury, build strength faster, and get
                      maximum results from every single rep—no gym required,
                      just you and your commitment.{" "}
                    </p>
                    <Link className="common-btn yellowBtn" href="#">
                      <button>
                        <span>👉</span> Ideal for busy dads who need quick daily
                        wins
                      </button>
                    </Link>
                  </div>
                  <div className="col-md-5 right remove-spacing">
                    <Image
                      src={benefits4}
                      alt="Habit Tracking System"
                      title="Habit Tracking System"
                      className="img-fluid"
                      unoptimized
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="row box">
              <div className="container">
                <div className="row">
                  <div className="col-md-7 left remove-spacing">
                    <h3>
                      05. Progress <span>Picture</span> Protocol
                    </h3>
                    <p className="textdesc">
                      Stop guessing how to perform exercises correctly. Get
                      clear, professional video demonstrations that show you
                      exactly how to do each movement safely and
                      effectively.{" "}
                    </p>{" "}
                    <p className="textdesc">
                      You'll avoid injury, build strength faster, and get
                      maximum results from every single rep—no gym required,
                      just you and your commitment.{" "}
                    </p>
                    <Link className="common-btn yellowBtn" href="#">
                      <button>
                        <span>👉</span> Perfect for seeing real, measurable
                        transformation
                      </button>
                    </Link>
                  </div>
                  <div className="col-md-5 right remove-spacing">
                    <Image
                      src={benefits5}
                      alt="Progress Picture Protocol"
                      title="Progress Picture Protocol"
                      className="img-fluid"
                      unoptimized
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* IF THIS SOUNDS LIKE YOU… */}
        <section id="sounds">
          <div className="container-fluid">
            <div className="row">
              <div className="col-md-5 bgimg left"></div>
              <div className="col-md-7 right">
                <h3 className="main-head">
                  If This <span>Sounds</span> Like You…
                </h3>
                <div className="box">
                  <h2>01</h2>
                  <p className="textdesc">
                    You're exhausted by 6pm and the
                    <span> thought of wrestling with your kids</span> or{" "}
                    <span>going for a walk with your partner or spouse</span>{" "}
                    feels like climbing a mountain—so you just sit on the couch
                    scrolling your phone instead, feeling{" "}
                    <span>guilty the entire time.</span>
                  </p>
                </div>
                <div className="box">
                  <h2>02</h2>
                  <p className="textdesc">
                    You wear "those" clothes (dark colors, loose, potentially
                    with a drawstring waist), all the while{" "}
                    <span>making excuses to stay covered up</span> because
                    you're{" "}
                    <span>embarrassed by what's happened to your body— </span>
                    and you
                    <span> hate that your kids are starting</span> to notice
                    your wardrobe changes.
                  </p>
                </div>
                <div className="box">
                  <h2>03</h2>
                  <p className="textdesc">
                    You catch a glimpse of yourself in the mirror getting out of
                    the shower and{" "}
                    <span>barely recognize the guy staring back</span>—wondering
                    when you became <span>"that dad" who let himself go </span>
                    and{" "}
                    <span>broke every promise you made to stay in shape.</span>
                  </p>
                </div>
                <div className="box">
                  <h2>04</h2>
                  <p className="textdesc">
                    You've told yourself <span>"I'll start Monday"</span> so
                    many times it's become a joke, and{" "}
                    <span>the weight of all those broken promises </span>
                    is crushing your confidence in every area of your
                    life—because if you{" "}
                    <span>can't even do this for yourself,</span> what else are
                    you failing at?
                  </p>
                </div>
                <div className="yellow-box">
                  <h3>You're not alone… and you're not broken.</h3>
                  <p>
                    You just need a system that finally makes consistency
                    possible.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* ACTUALLY WORK */}
        <section id="actually-work">
          <div className="container remove-spacing">
            <div className="row">
              <h2 className="main-head pattern remove-spacing">
                Here's What Makes This Program <span>Actually Work</span>
              </h2>
            </div>
            <div className="row top">
              <div className="col-md-6 right">
                <div className="box">
                  <h3>
                    You're not doing this <span>alone</span> in the dark
                  </h3>
                  <p className="textdesc">
                    Unlike programs that dump a workout plan on you and
                    disappear, you get daily motivational messages that keep you
                    locked in and remind you why you started—especially on the
                    days you want to quit.
                  </p>
                </div>
              </div>
              <div className="col-md-6 left">
                <div className="box">
                  <h3>
                    Real accountability that <span>actually works</span>
                  </h3>
                  <p className="textdesc">
                    Most programs hope you'll stay consistent. We guarantee it
                    with weekly check-ins that keep you honest and on
                    track—because accountability is the difference between
                    another failed attempt and actual transformation. No ChatGPT
                    "RoboCoach" here.
                  </p>
                </div>
              </div>
              <div className="col-md-6 right">
                <div className="box">
                  <h3>
                    We celebrate the small wins that build unstoppable{" "}
                    <span>momentum</span>
                  </h3>
                  <p className="textdesc">
                    While other programs only care about your "after photo," we
                    give you habit-tracking to-do lists that help you stack
                    small daily victories—because that's how you build the
                    confidence and self-trust that changes everything.
                  </p>
                </div>
              </div>
              <div className="col-md-6 left">
                <div className="box">
                  <h3>
                    <span>You'll see the proof </span>(and so will everyone
                    else)
                  </h3>
                  <p className="textdesc">
                    Progress photos aren't just about vanity—they're about
                    showing yourself undeniable evidence that you're becoming
                    the man you said you would be, which fuels motivation like
                    nothing else can.
                  </p>
                </div>
              </div>
              <div className="col-md-6 right">
                <div className="box">
                  <h3>
                    It's not just pushups — it's a <span>complete system</span>
                  </h3>
                  <p className="textdesc">
                    We pair the pushup challenge with a total body exercise
                    program and simple cardio plan so you're not just getting
                    stronger in the chest, you're building a physique that has
                    the energy and endurance to actually show up for your
                    family—without spending hours in a gym.
                  </p>
                </div>
              </div>
              <div className="col-md-6 left">
                <div className="box">
                  <h3>
                    All in <span>12 minutes</span> per day - or less.
                  </h3>
                  <p className="textdesc">
                    Just because you sign up for a program doesn't mean that
                    your life is going to get any less hectic. We make our
                    sessions together brief, great, and gone.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* LIMITED OFFER */}
        <section id="limited-offer">
          <div className="container">
            <div className="row">
              <h2 className="main-head pattern">
                Everything You <span>Get Today</span> (Limited Offer)
              </h2>
              <div className="limited-offer-box">
                <div className="row">
                  <div className="col-md-6 remove-spacing">
                    <ul>
                      <li>
                        <span>
                          <FaCheck />
                        </span>
                        Full Pushup Challenge Training
                      </li>
                      <li>
                        <span>
                          <FaCheck />
                        </span>
                        Step-by-Step Video Tutorials
                      </li>
                      <li>
                        <span>
                          <FaCheck />
                        </span>
                        Daily Coaching + Motivation
                      </li>
                      <li>
                        <span>
                          <FaCheck />
                        </span>
                        Weekly Accountability Check-ins
                      </li>
                      <li>
                        <span>
                          <FaCheck />
                        </span>
                        Habit Tracking System
                      </li>
                      <li>
                        <span>
                          <FaCheck />
                        </span>
                        Progress Picture Blueprint
                      </li>
                      <li>
                        <span>
                          <FaCheck />
                        </span>
                        Simple Total Body Workout System
                      </li>
                      <li>
                        <span>
                          <FaCheck />
                        </span>
                        Cardio Quick-Start Guide
                      </li>
                    </ul>
                  </div>
                  <div className="col-md-6">
                    <Image
                      src={LimitedOffer}
                      alt="Limited Offer"
                      title="Limited Offer"
                    ></Image>
                  </div>
                  <div className="custom-border"></div>
                  <div className="col-6 col-sm-6 col-md-6 col-lg-6 total">
                    <h3>Total Real Value:</h3>
                    <h2>Today Only:</h2>
                  </div>
                  <div className="col-6 col-sm-6 col-md-6 col-lg-6 value">
                    <h3>
                      <span className="stroke-through">$247</span>
                    </h3>
                    <h2>$47</h2>
                  </div>
                </div>
                <Link className="common-btn yellowBtn" href="#">
                  <button>YES! I Want This for $47</button>
                </Link>
              </div>
            </div>
          </div>
        </section>
        {/* IMAGINE WAKING  */}
        <section id="imagine-waking">
          <div className="container">
            <div className="row">
              <h2 className="main-head pattern remove-spacing">
                Imagine waking up <span> 30 days </span> from now...
              </h2>
              <p className="textdesc remove-spacing">
                What would it feel like to look in the mirror and recognize the
                strong, disciplined man staring back—the one who said he'd do
                something and actually did it? What would your wife and kids
                think?
              </p>
            </div>
            <div className="row top">
              <h3 className="remove-spacing">
                Here's what happens when you stop letting fear make your
                decisions:
              </h3>
            </div>
            <div className="row box">
              <li>
                <span>
                  <FaCheck />
                </span>
                <p>
                  Your confidence skyrockets because you proved to yourself you
                  can follow through
                </p>
              </li>
            </div>
            <div className="row box">
              <li>
                <span>
                  {" "}
                  <FaCheck />
                </span>{" "}
                <p>
                  Your energy returns and you're present with your family
                  instead of checked out on the couch
                </p>
              </li>
            </div>
            <div className="row box">
              <li>
                <span>
                  {" "}
                  <FaCheck />
                </span>
                <p>
                  Your wife notices (trust me, she will) and that spark you
                  thought was gone? It comes back.
                </p>
              </li>
            </div>
            <div className="row box">
              <li>
                <span>
                  {" "}
                  <FaCheck />
                </span>{" "}
                <p>
                  Your kids see a different dad —one who leads by example, not
                  excuses.
                </p>
              </li>
            </div>
            <div className="row box">
              <li>
                <span>
                  {" "}
                  <FaCheck />
                </span>{" "}
                <p>
                  Everything else gets easier because the discipline you build
                  here spills into your work, your relationships, your entire
                  life.
                </p>
              </li>
            </div>
            <div className="row starts-today">
              <p>
                You don't just get a better body. You get your identity back.
                You become the man you've been telling yourself you'd be
                "someday."
              </p>
              <h3>
                And someday? <span>It starts today.</span>
              </h3>
            </div>
            <div className="row">
              <Link className="common-btn yellowBtn" href="#">
                <button>Yes! I'm ready for my transformation — $47</button>
              </Link>
            </div>
          </div>
        </section>
        {/* YOUR MOMENT */}
        <section id="your-moment">
          <div className="container">
            <div className="row">
              <h2 className="main-head pattern remove-spacing">
                This Is <span>Your Moment.</span> Don't Let Another{" "}
                <span className="yellow-text">"Monday"</span> Go By.
              </h2>
              <Link className="common-btn whiteBtn" href="#">
                <button>Over 80% Off — Limited-Time Offer</button>
              </Link>
              <Link className="common-btn yellowBtn" href="#">
                <button>YES! I WANT THIS FOR $47</button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default page;
