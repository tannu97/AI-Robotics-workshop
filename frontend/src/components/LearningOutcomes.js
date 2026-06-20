import React from "react";
import "./LearningOutcomes.css";

const OUTCOMES = [
  {
    icon: "🐍",
    title: "Python Programming",
    desc: "Write real code from day one — loops, functions, and logic that actually does things.",
    tag: "Coding",
  },
  {
    icon: "🧠",
    title: "AI Fundamentals",
    desc: "Understand how machine learning works and train a simple model using real data.",
    tag: "AI / ML",
  },
  {
    icon: "🤖",
    title: "Robotics Basics",
    desc: "Simulate a robot, give it instructions, and watch it navigate a virtual environment.",
    tag: "Robotics",
  },
  {
    icon: "🔍",
    title: "Problem-Solving Mindset",
    desc: "Break big problems into small steps — a skill that goes way beyond this workshop.",
    tag: "Thinking",
  },
  {
    icon: "🛠",
    title: "Build a Real Project",
    desc: "Ship a complete mini AI-powered project by week 4 you can show friends and family.",
    tag: "Project",
  },
  {
    icon: "🤝",
    title: "Collaborate & Present",
    desc: "Work in small teams, give peer feedback, and present your project on demo day.",
    tag: "Soft Skills",
  },
];

export default function LearningOutcomes() {
  return (
    <section className="outcomes" id="outcomes">
      <div className="container">
        <div className="outcomes__header">
          <span className="section-label">What You'll Learn</span>
          <h2 className="section-title">6 real skills, 4 weeks</h2>
          <p className="section-sub">
            Not certificates of participation — real skills your kid can actually use.
          </p>
        </div>

        <div className="outcomes__grid">
          {OUTCOMES.map((o, i) => (
            <div key={i} className="outcomes__card">
              <div className="outcomes__card-top">
                <span className="outcomes__icon">{o.icon}</span>
                <span className="outcomes__tag">{o.tag}</span>
              </div>
              <h3 className="outcomes__title">{o.title}</h3>
              <p className="outcomes__desc">{o.desc}</p>
            </div>
          ))}
        </div>

        <div className="outcomes__cta-bar">
          <div className="outcomes__cta-text">
            <strong>Ready to start the journey?</strong>
            <span>Limited to 20 students per batch. Seats fill up fast.</span>
          </div>
          <button
            className="outcomes__cta-btn"
            onClick={() => document.getElementById("register")?.scrollIntoView({ behavior: "smooth" })}
          >
            Claim Your Seat →
          </button>
        </div>
      </div>
    </section>
  );
}
