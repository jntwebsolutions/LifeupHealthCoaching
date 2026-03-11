"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import "./style.css";
const page = () => {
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
      question: "What's the healthiest breakfast for busy parents?",
      answer: (
        <>
          A smoothie with protein, healthy fat, and greens. It takes 5 minutes,
          keeps you full until lunch, and doesn't require cooking or cleanup.
          Blend protein powder, frozen berries, spinach, coconut cream, water,
          and nut milk. Done.<br></br>
          <b>Quick alternative if you hate smoothies:</b>
          <span>Apple + nut butter</span>
          <span>Overnight oats (prep the night before)</span>
          <span>Hard-boiled eggs + fruit (batch-cook on Sunday)</span>
          <a
            href="https://lifeuphealthcoaching.com/blogs/whats-the-healthiest-breakfast-for-busy-parents"
            className="full-blog"
            target="_blank"
          >
            Read the full post here
          </a>
        </>
      ),
    },
    {
      question: "How do I stop waking up at 3am?",
      answer: (
        <>
          The 3am wake-up is usually your body's stress response kicking
          in—cortisol spikes, blood sugar crashes, or an overactive mind. To
          stop it: eat dinner 2-3 hours before bed, cut alcohol after 7pm, do a
          brain dump before sleep, and keep your bedroom cool and dark.
          Consistency matters more than perfection.<br></br>
          <b>Quick fixes to try tonight:</b>
          <span>Write down tomorrow's worries before bed (brain dump)</span>
          <span>Stop eating 3 hours before sleep</span>
          <span>Keep bedroom at 65-68°F</span>
          <span>No screens after 9pm</span>
          <a
            href="https://lifeuphealthcoaching.com/blogs/how-do-i-stop-waking-up-at-3am"
            className="full-blog"
            target="_blank"
          >
            Read the full post here
          </a>
        </>
      ),
    },
    {
      question: "Can I get in shape without a gym membership?",
      answer: (
        <>
          Absolutely. Some of the fittest people I know have never set foot in a
          gym. What you need: bodyweight exercises, resistance bands, stairs,
          and the willingness to move consistently. Your living room, a park, or
          your office stairwell will do just fine.<br></br>
          <b>Quick wins:</b>
          <span>Bodyweight circuits (squats, push-ups, lunges, planks)</span>
          <span>Resistance bands (pack into a shoe, work your whole body)</span>
          <span>Walk + find hills or stairs</span>
          <span>Play hard with your kids</span>
          <a
            href="https://lifeuphealthcoaching.com/blogs/can-i-get-in-shape-without-a-gym-membership"
            className="full-blog"
            target="_blank"
          >
            Read the full post here
          </a>
        </>
      ),
    },
    {
      question: "What is a Functional Medicine Detox?",
      answer: (
        <>
          A functional medicine detox is a 7, 14, or 21 day program I recommend
          to virtually all wellness clients looking to begin a health plan.
          Using a combination of short term dietary intervention, nutritional
          support shakes and liver detoxifying supplements, you can expect to
          lose weight and inflammation (5-15 lbs), improve digestion and
          increase energy, among numerous other benefits.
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
          that lasts.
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
          <span>Playing tag with your kids like you mean it</span>
          <a
            href="https://lifeuphealthcoaching.com/blogs/is-15-minutes-of-exercise-even-worth-it/"
            className="full-blog"
            target="_blank"
          >
            Read the full post here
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
          wellness guru), this one's for you.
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
          you a clue.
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
    {
      question: <>Why am I bloated after eating "healthy" foods?</>,
      answer: (
        <>
          Some foods (like broccoli, beans, and onions) are high in fermentable
          fibers. For some people, these can trigger bloating or pain. Pineapple
          core shots can help ease motility and digestion.
        </>
      ),
    },
    {
      question: "Can chewing really affect digestion?",
      answer: (
        <>
          Absolutely. Chewing more thoroughly slows down your eating, promotes
          better enzyme release, and improves nutrient absorption. Plus, strong
          chewing can support jaw development and even reduce snoring.
        </>
      ),
    },
    {
      question: "What's the deal with ultra-processed food and gut health?",
      answer: (
        <>
          They’re often soft, melt-in-your-mouth, and stripped of fiber. That
          means faster eating, more calories, blood sugar spikes, and a confused
          gut. Swap in whole foods that make you chew—your gut (and waistline)
          will thank you.
        </>
      ),
    },
    {
      question: "Any easy habits to support gut health?",
      answer: (
        <>
          <span>Hydrate first thing every morning</span>
          <span>Move daily (even just walking)</span>
          <span>Eat a wide variety of fiber-rich foods</span>
          <span>Limit added sugars and processed food</span>
          <span>Try fermented foods like kefir or kimchi</span>
          <span>Consider a footstool for better bathroom posture</span>
        </>
      ),
    },
    {
      question: "When should I worry?",
      answer: (
        <>
          If symptoms like bloating, pain, or diarrhea persist for more than a
          few weeks, it’s time to dig deeper. Gut imbalances, food intolerances,
          or even autoimmune issues could be at play.
          <br></br>
          Got more questions? That’s what I’m here for.{" "}
          <a
            href="https://derekopperman-uv.xperiencify.io/three-day-mini-course/order/"
            target="_blank"
          >
            Join the $3 Mini Course{" "}
          </a>
          or reach out for 1:1 support. Let’s get your gut back on track.
        </>
      ),
    },
  ];
  return (
    <div id="parent-ask-derek" className="page-top-spacing">
      {/* BANNER */}
      <div id="page-banner" className="space bgimg">
        <div className="container">
          <div className="row">
            <h2 className="main-head">parents ask derek</h2>
            <ul>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>/</li>
              <li>
                <Link href="/about-us">About Us</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div id="faq">
        <div className="container">
          <div className="row">
            <h2 className="main-head pattern">
              Frequently Asked <span className="pattern-word">Questions</span>
            </h2>
          </div>
          <div className="row">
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
    </div>
  );
};

export default page;
