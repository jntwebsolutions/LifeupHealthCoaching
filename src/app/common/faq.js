"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Faq1 from "../assests/faq1.webp";
import Faq2 from "../assests/faq2.webp";
import faqImageStar from "../assests/faq-image-star.webp";

const Faq = () => {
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

  const faqs = [
    {
      question: "What is a Functional Medicine Detox?",
      answer: (
        <>
          A functional medicine detox is a 7, 14, or 21 day program I recommend
          to virtually all wellness clients looking to begin a health plan.
          Using a combination of short term dietary intervention, nutritional
          support shakes and liver detoxifying supplements, you can expect to
          lose weight and inflammation (5-15 lbs), improve digestion and
          increase energy, among numerous other benefits.<br></br><br></br>
          <a
            href="https://lifeuphealthcoaching.com/blogs/how-can-busy-parents-sleep-better/"
            className="full-blog"
            target="_blank"
          >
            Check out the full post for 5 realistic sleep upgrades you can start
            tonight.
          </a>
        </>
      ),
    },
    {
      question: "How can I cut calories without feeling miserable?",
      answer: (
        <>
          You don’t need to starve, suffer, or start a juice cleanse to cut
          calories. Tiny swaps can make a big difference—like trading sugary
          sauces for spice blends, choosing almond milk over whole, or going
          open-faced with your sandwich. These changes might not seem huge, but
          over time, they add up. You’ll still get flavor, energy, and
          results—without feeling deprived (or doing 100 burpees to earn
          dinner).
         <br></br><br></br>
          <a
            href="https://lifeuphealthcoaching.com/blogs/how-can-i-cut-calories-without-feeling-miserable/"
            className="full-blog"
            target="_blank"
          >
            Read the full blog post for 5 simple, sanity-saving calorie cuts
            that actually stick.
          </a>
        </>
      ),
    },
    {
      question: "How can I get more energy as a busy parent?",
      answer: (
        <>
          Look, I’ve been there—eating dinner at 9, crashing at midnight, and
          wondering how anyone has the energy to “do it all.” The truth? You
          don’t need more hours in the day—you need better fuel, smarter
          recovery, and a few key habits that actually work with your real life.
          This one’s not about hype—it’s about getting your spark back in a way
          that lasts.<br></br><br></br>
          <a
            href="https://lifeuphealthcoaching.com/blogs/how-can-i-get-more-energy-as-a-busy-parent/"
            className="full-blog"
            target="_blank"
          >
            Read the full post for my go-to strategies that actually boost
            energy when you’re running on empty.
          </a>
        </>
      ),
    },
    {
      question: "Is 15 minutes of exercise even worth it?",
      answer: (
        <>
          Yes. Yes. A thousand times yes.<br></br> Fifteen minutes of movement
          can boost your mood, metabolism, and mental clarity—especially when
          it's consistent.<br></br> If you’re doing something that gets your
          heart rate up, challenges your muscles, or helps you reset your brain:
          it counts.<br></br>
          <b>Quick wins:</b>
          <span>Two circuits of bodyweight moves</span>
          <span>A brisk walk + stairs</span>
          <span>Playing tag with your kids like you mean it</span><br></br>
          <a
            href="https://lifeuphealthcoaching.com/blogs/is-15-minutes-of-exercise-even-worth-it/"
            className="full-blog"
            target="_blank"
          >
            Learn more
          </a>
        </>
      ),
    },
    {
      question: "Does food affect my mood (and my kid’s)?",
      answer: (
        <>
          Yup. What you eat affects your mood, your energy, your focus - even
          your patience level when your kid dumps a bag of cheddar goldfish in
          the laundry basket.<br></br> In this post, we break down the three
          types of foods (the good, the hype-y, and the heavy) and how they
          influence the way you feel - as a parent, a partner, and a person just
          trying to keep it together.<br></br> If you want to eat in a way that
          helps you show up calm, clear, and balanced (without going full
          wellness guru), this one's for you.<br></br><br></br>
          <a
            href="https://lifeuphealthcoaching.com/blogs/who-do-you-want-to-be-today/"
            className="full-blog"
            target="_blank"
          >
            Read the full post here.
          </a>
        </>
      ),
    },
    {
      question: "What does healthy poop actually look like?",
      answer: (
        <>
          Smooth, brown, sausage-shaped, and easy to pass without straining. If
          your poop is hard, loose, or inconsistent, your body might be giving
          you a clue.<br></br><br></br>
          <a
            href="https://lifeuphealthcoaching.com/blogs/gut-check-hows-your-poop/"
            className="full-blog"
            target="_blank"
          >
            Read the full post here
          </a>
        </>
      ),
    },
  ];

  return (
    <section id="faq" className="mobile-spacing-add">
      <div className="container">
        <div className="row">
          <div className="col-lg-6 mobile-spacing-remove">
            <div className="Faq1">
              <Image
                src={Faq1}
                alt="Faq1"
                title="Faq1"
                className="img-fluid"
                unoptimized
              />
            </div>
            <div className="faqImageStar">
              <Image
                src={faqImageStar}
                alt="faqImageStar"
                title="faqImageStar"
                className="img-fluid"
                unoptimized
              />
            </div>
            <div className="Faq2">
              <Image
                src={Faq2}
                alt="Faq2"
                title="Faq2"
                className="img-fluid"
                unoptimized
              />
            </div>
          </div>
          <div className="col-lg-6 text mobile-spacing-remove">
            <h2 className="main-head">
              Parents ask <span className="pattern-word">Derek</span>
            </h2>
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <div
                  className={`faq-item ${openIndex === index ? "active" : ""}`}
                  key={index}
                >
                  <button
                    className="faq-question"
                    onClick={() => toggle(index)}
                  >
                    <div className="questions">{faq.question}</div>
                    <span className="arrow" />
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
    </section>
  );
};

export default Faq;
