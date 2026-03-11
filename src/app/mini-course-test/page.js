import React from "react";
import Link from "next/link";
import "./style.css";
import Image from "next/image";
import Faq from "../common/faq";
import minicourse from "../assests/Three day expiring mini course.webp";
import DailyMiniLesson from "../assests/DailyMiniLesson.webp";
import SimpleHabitAction from "../assests/Simple Habit Action.webp";
import MiniWinsTracker from "../assests/Mini Wins Tracker.webp";
import CommunityAccess from "../assests/Community Access.webp";
import Reclaim from "../assests/Reclaim1.webp";
import MeetYourCoach from "../assests/MeetYourCoach.webp";
import FullComeback from "../assests/FullComeback.webp";
import PrivateCoaching from "../assests/Private Coaching.webp";
const page = () => {
  return (
    <>
      <div id="mini-course-test">
        {/* BANNER */}
        <div id="banner">
          <div className="container">
            <div className="row">
              <h2 className="main-head">The $3 Mini Course</h2>
              <p className="textdesc">3 Days. 3 Simple Habits. Big Momentum.</p>
              <Link className="common-btn yellowBtn" href="">
                <button>Purchase This Course</button>
              </Link>
            </div>
          </div>
        </div>
        {/* COURSE DESCRIPTION */}
        <div id="course-description">
          <div className="container">
            <div className="row">
              <div className="col-md-6 left">
                <h2 className="main-head pattern">
                  Course <span className="pattern-word">Description</span>
                </h2>
                <p className="textdesc">
                  This isn’t a detox, a diet, or a guilt trip. It’s a reset
                  button—designed for real life.
                </p>
                <ul>
                  <li>
                    <span>👉</span> Feel better in your body—fast
                  </li>
                  <li>
                    <span>👉</span> Rebuild energy and self-trust
                  </li>
                  <li>
                    <span>👉</span> No calorie counting, no complicated rules
                  </li>
                  <li>
                    <span>👉</span> Just the next small right step
                  </li>
                </ul>
                <Link className="common-btn yellowBtn" href="">
                  <button>Try the $3 Mini Course</button>
                </Link>
              </div>
              <div className="col-md-6">
                <Image
                  src={minicourse}
                  alt="Three day expiring mini course"
                  title="Three day expiring mini course"
                  className="img-fluid"
                  unoptimized
                />
              </div>
            </div>
          </div>
        </div>
        {/* LEARN */}
        <div id="learn">
          <div className="container">
            <div className="row">
              <h2 className="main-head pattern">
                What You’ll Learn From This{" "}
                <span className="pattern-word">Course</span>
              </h2>
              <p className="textdesc">3 Days. 3 Simple Habits. Big Momentum.</p>
            </div>
            <div className="row learn-all-boxes">
              <div className="col-lg-3">
                <div className="learn-box">
                  <p className="number">01</p>
                  <div className="img">
                    <Image
                      src={DailyMiniLesson}
                      alt="Daily-Mini-Lesson"
                      title="Daily-Mini-Lesson"
                      className="img-fluid"
                      unoptimized
                    />
                  </div>
                  <h2 className="main-head pattern">Daily Mini Lesson</h2>
                  <p className="textdesc">Quick, doable insights</p>
                </div>
              </div>
              <div className="col-lg-3">
                <div className="learn-box">
                  <p className="number">02</p>
                  <div className="img">
                    <Image
                      src={SimpleHabitAction}
                      alt="Daily-Mini-Lesson"
                      title="Daily-Mini-Lesson"
                      className="img-fluid"
                      unoptimized
                    />
                  </div>
                  <h2 className="main-head pattern">Simple Habit Action</h2>
                  <p className="textdesc">Just 1 step a day</p>
                </div>
              </div>
              <div className="col-lg-3">
                <div className="learn-box">
                  <p className="number">03</p>
                  <div className="img">
                    <Image
                      src={MiniWinsTracker}
                      alt="Mini-Wins-Tracker"
                      title="Mini-Wins-Tracker"
                      className="img-fluid"
                      unoptimized
                    />
                  </div>
                  <h2 className="main-head pattern">Mini Wins Tracker</h2>
                  <p className="textdesc">Celebrate your momentum</p>
                </div>
              </div>
              <div className="col-lg-3">
                <div className="learn-box">
                  <p className="number">04</p>
                  <div className="img">
                    <Image
                      src={CommunityAccess}
                      alt="Community-Access"
                      title="Community-Access"
                      className="img-fluid"
                      unoptimized
                    />
                  </div>
                  <h2 className="main-head pattern">Community Access</h2>
                  <p className="textdesc">Stay supported</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* WHY IT WORKS */}
        <div id="why-it-works">
          <div className="container">
            <div className="row">
              <div className="col-md-6 left">
                <div className="">
                  <h2 className="main-head pattern">
                    Why It <span className="pattern-word">Works</span>
                  </h2>
                  <p className="textdesc reset">
                    A Reset That Respects Real Life
                  </p>
                  <p className="textdesc">
                    We know you&apos;re busy. This course isn&apos;t about
                    extremes—it&apos;s about alignment. It&apos;s built to help
                    you trust yourself again, one small win at a time. Forget
                    the overwhelm. Forget perfection. This mini course is
                    designed for real people with real schedules—like you.
                  </p>

                  <Link className="common-btn blackBtn" href="">
                    <button>Try the $3 Mini Course</button>
                  </Link>
                </div>
              </div>
              <div className="col-md-6">
                <div className="right">
                  <h2 className="main-head pattern">
                    Benefits of the $3 Mini{" "}
                    <span className="pattern-word">Course</span>
                  </h2>
                  <div className="icon-list">
                    <div className="main-head">🔄 Reset Without the Rules</div>
                    <p className="textdesc">
                      No rigid plans. No calorie tracking. Just simple,
                      sustainable habits that fit into your real life.
                    </p>
                  </div>
                  <div className="icon-list">
                    <div className="main-head">🌟 Feel Better—Fast</div>
                    <p className="textdesc">
                      Experience noticeable changes in your energy, mood, and
                      confidence—without overhauling your life.
                    </p>
                  </div>
                  <div className="icon-list">
                    <div className="main-head">
                      🧘‍♀ Rebuild Trust in Yourself
                    </div>
                    <p className="textdesc">
                      Forget the “on track/off track” cycle. Learn to listen to
                      your body and follow through with ease.
                    </p>
                  </div>
                  <div className="icon-list">
                    <div className="main-head">💪 Start Small, Win Big</div>
                    <p className="textdesc">
                      We guide you to reconnect with how you feel—so you can
                      make choices from a place of power, not pressure.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* MEET YOUR COACH */}
        <div id="meet-your-coach">
          <div className="container">
            <div className="row">
              <div className="col-md-7 left">
                <h2 className="main-head pattern">
                  Meet Your <span className="pattern-word">Coach:</span>
                  Derek Opperman
                </h2>
                <p className="textdesc">
                  I’m Derek, and I’ll be guiding you through this 3-day journey.
                  <br></br>
                  I’m not here to overwhelm you—I’m here to help you reconnect
                  with what actually works.<br></br> With years of experience
                  helping people simplify wellness and build habits that stick,
                  I created this mini course to give you a realistic, refreshing
                  way to feel better—fast.<br></br> Let’s hit reset, together.
                </p>
                <Link className="common-btn yellowBtn" href="">
                  <button>Start the $3 Mini Course Today</button>
                </Link>
              </div>
              <div className="col-md-5 right">
                <div className="pattern">
                  <Image
                    src={Reclaim}
                    alt="Reclaim"
                    title="Reclaim"
                    className="img-fluid"
                    unoptimized
                  />
                </div>
                <div className="image">
                  <Image
                    src={MeetYourCoach}
                    alt="Meet-Your-Coach"
                    title="Meet-Your-Coach"
                    className="img-fluid"
                    unoptimized
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* MORE COURSES */}
        <div id="more-courses">
          <div className="container">
            <div className="row">
              <h2 className="main-head pattern">
                More Courses for <span className="pattern-word">You</span>
              </h2>
              <div className="row more-courses-boxes">
                <div className="col-md-6 left">
                  <Image
                    src={FullComeback}
                    alt="The Full Comeback: Derek’s Premium Coaching Course"
                    title="The Full Comeback: Derek’s Premium Coaching Course"
                    className="img-fluid"
                    unoptimized
                  />
                  <div className="text">
                    <h2 class="main-head">
                      The Full Comeback: Derek’s Premium Coaching Course
                    </h2>
                    <p className="textdesc">
                      You’ve tried the quick fixes. Now it’s time for the full
                      reset. This premium program is for parents who are done
                      dabbling. You want energy you can count on. A body that
                      works with you - not against you.
                    </p>
                    <Link className="common-btn yellowBtn" href="">
                      <button>Apply for Coaching</button>
                    </Link>
                  </div>
                </div>
                <div className="col-md-6 right">
                  <Image
                    src={PrivateCoaching}
                    alt="Private Coaching 1-on-1 support for real change that lasts."
                    title="Private Coaching 1-on-1 support for real change that lasts."
                    className="img-fluid"
                    unoptimized
                  />
                  <div className="text">
                    <h2 class="main-head">
                      Private Coaching<br></br> 1-on-1 support for real change
                      that lasts.
                    </h2>
                    <p className="textdesc">
                      You want to go deeper? We’ll build a personalized plan
                      using lab tests, nutrition protocols, and habit tracking
                      to restore your health and confidence.
                    </p>
                    <Link className="common-btn yellowBtn" href="">
                      <button>Apply for Coaching</button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* FAQ */}
        <Faq />
        {/* ENROLLMENT */}
        <div id="enrollment">
          <div className="container">
            <div className="row">
              <h2 className="main-head pattern">
                complete your enrollment below
              </h2>
              <p className="textdesc">
                Review the summary below and make your $3 course payment.{" "}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default page;
