import React from "react";
import Image from "next/image";
import Link from "next/link";
import AndrewLoeb from "../assests/Andrew Loeb B&A.webp";
import DanHahn from "../assests/Dan Hahn shoulder mobility B&A.webp";
import JennC from "../assests/Jenn C B&A squat.webp";
import AndrewClark from "../assests/Andrew Clark B&A.webp";
import AGPOSTURE from "../assests/AG POSTURE B&A.webp";
import MattMatruski from "../assests/Matt Matruski B&A squat.webp";
import LifeupHealthTransfromationWeeks from "../assests/Lifeup Health Transfromation 8 Weeks.webp";
const realtransformations = () => {
  return (
    <>
      <div
        id="real-people-real-transformations"
        className="mobile-spacing-add tablet-spacing-add"
      >
        <div className="container">
          <div className="row">
            <h2 className="main-head pattern">
              Real People, Real Transformation
            </h2>
          </div>
          <div className="row all-before-after">
            <div className="col-md-4 left">
              <div className="name">
                <p>LifeUP Health Transformation</p>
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
                <p>LifeUP Health Transformation</p>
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
                <span>1 Session</span>
                <span>12 Weeks</span>
              </div>
            </div>
            <div className="col-md-4 right">
              <div className="name">
                <p>LifeUP Health Transformation</p>
                <p>12 Weeks</p>
              </div>
              <Image
                src={JennC}
                alt="Jenn C B&A squat"
                title="Jenn C B&A squat"
                className="img-fluid"
                unoptimized
              />
              <div className="beforeafter">
                <span>1 Session</span>
                <span>12 Weeks</span>
              </div>
            </div>
          </div>
          <div className="row all-before-after">
            <div className="col-md-4 left">
              <div className="name">
                <p>LifeUP Health Transformation</p>
                <p>8 Weeks</p>
              </div>
              <Image
                src={LifeupHealthTransfromationWeeks}
                alt="Lifeup Health Transfromation 8 Weeks"
                title="Lifeup Health Transfromation 8 Weeks"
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
                <p>LifeUP Health Transformation</p>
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
                <span>1 Session</span>
                <span>12 Weeks</span>
              </div>
            </div>
            <div className="col-md-4 right">
              <div className="name">
                <p>LifeUP Health Transformation</p>
                <p>12 Weeks</p>
              </div>
              <Image
                src={MattMatruski}
                alt="Matt Matruski B&A squat"
                title="Matt Matruski B&A squat"
                className="img-fluid"
                unoptimized
              />
              <div className="beforeafter">
                <span>1 Session</span>
                <span>12 Weeks</span>
              </div>
            </div>
          </div>
          <Link
            className="common-btn yellowBtn"
            href="https://calendly.com/lifeup-health/20min?back=1&month=2025-10"
            target="_blank"
          >
            <button>Book An Appointment</button>
          </Link>
        </div>
      </div>
    </>
  );
};

export default realtransformations;
