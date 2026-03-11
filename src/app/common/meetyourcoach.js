import React from "react";
import Link from "next/link";
import Image from "next/image";
import Reclaim from "../assests/Reclaim1.webp";
import MeetYourCoach from "../assests/MeetYourCoach.webp";
const meetyourcoach = () => {
  return (
    <>
      <div
        id="meet-your-coach"
        className="mobile-spacing-add tablet-spacing-add"
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-7 col-md-12 left mobile-spacing-remove">
              <h2 className="main-head pattern">
                Meet Your <span className="pattern-word">Coach:</span> Derek
                Opperman
              </h2>
              <p className="textdesc">
                I'm Derek, and I'll be walking with you through this 3-day
                reset. I'm not here to add another impossible standard to your
                life—I'm here to help you rediscover what actually works for
                your body and your reality.
                <br></br>
                After 15+ years and 15,000+ coaching sessions with overwhelmed
                parents just like you, I've learned that the smallest changes
                create the biggest breakthroughs. I created this mini course
                because you deserve a plan that respects your chaos instead of
                ignoring it. Ready to feel like yourself again? Let's do this
                together.
              </p>
              <Link
                className="common-btn yellowBtn"
                href="/about-us"
                target="_blank"
              >
                <button>Let Derek Guide Your Reset</button>
              </Link>
            </div>
            <div className="col-lg-5 col-md-12 right mobile-spacing-remove">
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
    </>
  );
};

export default meetyourcoach;
