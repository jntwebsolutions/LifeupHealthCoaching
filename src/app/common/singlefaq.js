"use client";

import { useState, useRef, useEffect } from "react";
import "./style.css";
import Link from "next/link";
import { HiOutlineArrowRight } from "react-icons/hi";
import { FaMinus, FaPlus } from "react-icons/fa";

const SingleFAQ = ({ singlefaqs = [] }) => {
  const [openIndex, setOpenIndex] = useState(0);
  const contentRefs = useRef([]);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  useEffect(() => {
    contentRefs.current.forEach((ref, idx) => {
      if (ref) {
        ref.style.maxHeight =
          openIndex === idx ? `${ref.scrollHeight}px` : "0px";
      }
    });
  }, [openIndex]);

  return (
    <div id="singlefaq" className="mobile-spacing-add tablet-spacing-add">
      <div className="container">
        <div className="row">
          <div className="col-lg-6 col-md-12 mobile-spacing-remove">
            <h2 className="main-head pattern">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="col-lg-6 col-md-12 mobile-spacing-remove"></div>
        </div>
        <div className="row">
          <div className="faq-list">
            {singlefaqs.map((faq, index) => (
              <div
                className={`faq-item ${openIndex === index ? "active" : ""}`}
                key={index}
              >
                <button className="faq-question" onClick={() => toggle(index)}>
                  <p> {faq.question}</p>
                  <span className="icon">
                    {openIndex === index ? <FaMinus /> : <FaPlus />}
                  </span>
                </button>
                <div
                  className="faq-answer"
                  ref={(el) => {
                    contentRefs.current[index] = el;
                  }}
                >
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleFAQ;
