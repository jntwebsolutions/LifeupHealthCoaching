import React from "react";
import beforeImage from "../assests/image1.jpg";
import afterImage from "../assests/image2.jpg";
import {
  ReactCompareSlider,
  ReactCompareSliderImage,
} from "react-compare-slider";
const reactcompare = () => {
  return (
    <>
      <div id="real-people-real-transformations">
        <div className="container">
          <div className="row">
            <h2 className="main-head pattern">
              Real People, Real Transformations
            </h2>
            <ReactCompareSlider
              itemOne={
                <ReactCompareSliderImage src={beforeImage.src} alt="Before" />
              }
              itemTwo={
                <ReactCompareSliderImage src={afterImage.src} alt="After" />
              }
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default reactcompare;
