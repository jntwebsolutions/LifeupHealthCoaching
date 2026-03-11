import React from "react";
import Image from "next/image";
import MiniCourse from "../assests/MiniCourse.webp";
import WorkWithMe from "../assests/Want to Go Deeper.webp";
import Alone from "../assests/Private Coaching for Real-Life Parents.webp";
import ArrowDown from "../assests/arrow-down.webp";
import ArrowDownRight from "../assests/arrow-down-right.webp";
import "./style.css";
import Link from "next/link";
const allservice = () => {
  return (
    <>
      <div id="Services" className="mobile-spacing-add bgimg">
        <div className="container">
          <div className="row">
            <h2 className="main-head pattern">
              Services for busy parents  <span className="pattern-word">(yes, You!)</span>
            </h2>
          </div>
          <div className="row service-inner">
            <div className="col-sm-6 col-lg-6 col-md-12 left">
              <h4>What’s Inside the $3 Mini Course</h4>
              <p className="textdesc">
                <b>It’s not a diet. It’s a starting line.</b>
              </p>
              <p className="textdesc">
                This 3-day course is built for parents juggling kids or a career
                who want change but don't know where to start.
              </p>
              <ul>
                <li>
                  <b>No gym required -</b> just 10-20 minutes at your schedule’s
                  convenience
                </li>
                <li>
                  <b>No starvation, no calorie counting -</b> in fact, eat more
                  with mindful precision
                </li>
                <li>
                  <b>Better sleep -</b> with just one simple hack
                </li>
                <li>
                  <b>Daily wins</b> (in just 5-20 min/day)
                </li>
              </ul>
              <p className="textdesc">
                You'll learn how to stop the downward spiral and stack one small
                victory on top of another—starting today.
              </p>
              <Link
                className="common-btn yellowBtn"
                href="/services/mini-course"
              >
                <button>Get the $3 Mini Course</button>
              </Link>
            </div>
            <div className="col-sm-6 col-lg-6 col-md-12 right">
              <Image
                src={MiniCourse}
                alt="What’s Inside the $3 Mini Course"
                title="What’s Inside the $3 Mini Course"
                className="img-fluid"
                unoptimized
              />
              <div className="join">
                <p>Join Today </p>
              </div>
            </div>
          </div>
          <Image
            src={ArrowDown}
            alt="Arrow Down"
            title="Arrow Down"
            className="img-fluid arrow-down"
            unoptimized
          />
          <div className="row service-inner work-with-me">
            <div className="col-sm-6 col-lg-6 col-md-12 left">
              <h4>
                Want to Go Deeper?<br></br> Work With Me 1:1
              </h4>
              <p className="textdesc">
                <b>Private Coaching for Real-Life Parents</b>
              </p>
              <p className="textdesc">
                When you're ready, I'll walk with you every step of the way.
             <br></br>
                My clients aren't chasing six-packs (yet). They're chasing
                energy. Stability. Dependable routines they don’t have to think
                about anymore so they can see version of themselves they
                recognize—and actually like in the mirror.
              </p>
              <p className="textdesc">
                <b>Together, we'll:</b>
              </p>
              <ul>
                <li>
                  <b>Identify what's draining your body</b> (labs, nutrition,
                  lifestyle audit)
                </li>
                <li>
                  <b>Build a simple, doable plan</b> that fits your reality, not
                  some fitness influencer's
                </li>
                <li>
                  <b>Get your momentum back</b> for good—no more Monday morning
                  restarts
                </li>
              </ul>
              <p className="textdesc">
                You don't need to be "ready." You just need to be honest and
                willing to try something that finally meets you where you are.
              </p>
              <Link
                className="common-btn yellowBtn"
                href="/services/private-coaching"
              >
                <button>Apply for Private Coaching</button>
              </Link>
            </div>
            <div className="col-sm-6 col-lg-6 col-md-12 right">
              <Image
                src={WorkWithMe}
                alt="Want to Go Deeper? Work With Me 1:1"
                title="Want to Go Deeper? Work With Me 1:1"
                className="img-fluid"
                unoptimized
              />
            </div>
          </div>
          <div className="arrow-right">
            <Image
              src={ArrowDownRight}
              alt="Arrow Down right"
              title="Arrow Down right"
              className="img-fluid arrow-down-right"
              unoptimized
            />
          </div>
          <div className="row service-inner Alone">
            <div className="col-sm-6 col-lg-6 col-md-12 left">
              <h4>Transform your lifestyle for good with our Eat the Apple, Take the Stairs course</h4>

              <p className="textdesc">
                Ready to go beyond the quick win? This comprehensive program
                gives you everything you need to reclaim your energy and feel
                like yourself again.
              </p>
              <p className="textdesc">
                <b>What you'll master:</b>
              </p>
              <ul>
                <li>
                  <b>Goal setting</b> and routine building that actually sticks
                </li>
                <li>
                  <b>Nutrition</b> practices and habits that keep you satisfied
                  (not starving)
                </li>
                <li>
                  <b>Exercise and movement</b> guidance so you can workout
                  anywhere—no gym required
                </li>
                <li>
                  <b>Sleep</b> practices and environments that yield the deep,
                  restorative rest you're craving
                </li>
              </ul>
              <p className="textdesc">
                This isn't another overwhelming program. It's the step-by-step
                system that takes you from survival mode to thriving—at your own
                pace, with your real life.
              </p>
              <Link
                className="common-btn yellowBtn"
                href="/services/premium-course"
              >
                <button> Learn More About the Premium Course</button>
              </Link>
            </div>
            <div className="col-sm-6 col-lg-6 col-md-12 right">
              <Image
                src={Alone}
                alt="You’re Not Alone"
                title="You’re Not Alone"
                className="img-fluid"
                unoptimized
              />
              <div className="join">
                <p>Join with Derek </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default allservice;
