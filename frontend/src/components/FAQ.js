import React, { useState } from "react";
import "./FAQ.css";

const FAQS = [
  {
    q: "Does my child need any coding experience before joining?",
    a: "Not at all. We start from absolute zero — no prior coding, robotics, or AI knowledge required. The only things your child needs are curiosity and a stable internet connection. We'll handle everything else.",
  },
  {
    q: "What devices and software will my child need?",
    a: "Any laptop or desktop with a modern browser (Chrome or Firefox recommended) works perfectly. We use browser-based tools, so there's nothing to install. A tablet can work for viewing but isn't ideal for coding activities.",
  },
  {
    q: "What if my child misses a live session?",
    a: "Every session is recorded and made available within 2 hours of ending. Your child can catch up at their own pace. We also hold a weekly doubt-clearing session every Friday where missed questions can be addressed.",
  },
  {
    q: "How are the live sessions structured?",
    a: "Each 2-hour live session has three parts: a 30-min concept introduction, a 60-min hands-on build activity, and a 30-min review and Q&A. Instructors actively monitor every student's screen progress during build time.",
  },
  {
    q: "Is ₹2,999 the final price? Are there any hidden fees?",
    a: "₹2,999 is the complete, all-inclusive fee — live sessions, recordings, course material, project tools, and the certificate. No hidden fees, no upsells, no extra charges whatsoever.",
  },
  {
    q: "What is your refund policy?",
    a: "If you're not satisfied after the first week (first 2 sessions), we'll issue a full refund, no questions asked. Our goal is for every child to be excited to log in each session.",
  },
];

function FAQItem({ q, a, open, onClick }) {
  return (
    <div className={`faq__item ${open ? "faq__item--open" : ""}`}>
      <button className="faq__question" onClick={onClick} aria-expanded={open}>
        <span>{q}</span>
        <span className="faq__chevron" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M4 7L9 12L14 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
      </button>
      <div className="faq__answer-wrap">
        <p className="faq__answer">{a}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="faq" id="faq">
      <div className="container">
        <div className="faq__layout">
          <div className="faq__left">
            <span className="section-label">FAQ</span>
            <h2 className="section-title" style={{ textAlign: "left" }}>
              Questions parents always ask
            </h2>
            <p className="section-sub" style={{ textAlign: "left", margin: 0 }}>
              Can't find your answer here? Drop us a message through the
              registration form and we'll get back within 4 hours.
            </p>
            <div className="faq__stat">
              <strong>98%</strong>
              <span>of parents say their child was excited for every session</span>
            </div>
          </div>

          <div className="faq__list">
            {FAQS.map((item, i) => (
              <FAQItem
                key={i}
                q={item.q}
                a={item.a}
                open={openIdx === i}
                onClick={() => setOpenIdx(openIdx === i ? -1 : i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
