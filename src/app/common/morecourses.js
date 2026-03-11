import React from "react";
import "./style.css";
import Image from "next/image";
import Link from "next/link";
import FullComeback from "../assests/FullComeback.webp";
import PrivateCoaching from "../assests/Private Coaching.webp";
const morecourses = () => {
  return (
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
                  This premium program is for parents who are done dabbling. You
                  want energy you can count on. A body that works with you - not
                  against you. And a plan that finally fits your real life
                  (kids, career, chaos and all).
                </p>
                <Link
                  className="common-btn yellowBtn"
                  href="/services/premium-coaching"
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
                  Private Coaching:<br></br> 1-on-1 Support for Change That
                  Lasts
                </h2>
                <p className="textdesc">
                  Ready to go deeper? This is where we get serious about your
                  comeback.
                  <br></br>
                  We’ll build a personalized plan using lab tests, targeted
                  nutrition protocols, and smart habit tracking to fully restore
                  your health and confidence.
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
  );
};

export default morecourses;
