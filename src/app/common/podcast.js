import React from "react";
import Link from "next/link";
import Image from "next/image";
import sharpandincontrol from "../assests/You used to , sharp, and in control. Now you're just trying to make it to bedtime.webp";
import ApplePodcast from "../assests/apple-podcast.webp";
import TheLifeUPHealthCoachingPodcast from "../assests/The LifeUP Health Coaching Podcast.webp";
const podcast = () => {
  return (
    <>
      <div id="newsletter" className="bgimg space mobile-spacing-add">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-md-6 left mobile-spacing-remove">
              <div className="podcast">
                <div className="image">
                  <Image
                    src={ApplePodcast}
                    alt="Apple-Podcast"
                    title="Apple-Podcast"
                    className="img-fluid ApplePodcast"
                    unoptimized
                  />
                </div>
                <div className="content">
                  <p>Listen on</p>
                  <h3>Apple Podcasts</h3>
                </div>
              </div>
              <h2 className="main-head">The LifeUP Health Coaching Podcast</h2>
              <p className="textdesc">
                Helping busy parents and professionals weave wellness throughout
                their busy schedules.
              </p>
              <Link
                className="common-btn yellowBtn"
                href="https://podcasts.apple.com/us/podcast/the-lifeup-health-coaching-podcast/id1835147448"
                target="_blank"
              >
                <button>Read More About Podcast</button>
              </Link>
            </div>
            <div className="col-lg-6 col-md-6 right mobile-spacing-remove">
              <Image
                src={TheLifeUPHealthCoachingPodcast}
                alt="The LifeUP Health Coaching Podcast"
                title="The LifeUP Health Coaching Podcast"
                className="img-fluid"
                unoptimized
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default podcast;
