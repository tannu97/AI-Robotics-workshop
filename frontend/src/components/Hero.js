import React, { useEffect, useRef } from "react";
import "./Hero.css";

const PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  emoji: ["🤖", "💡", "⚡", "🚀", "🧠", "🔬", "💻", "🛸"][i % 8],
  x: 10 + Math.random() * 80,
  y: 10 + Math.random() * 80,
  delay: i * 0.4,
  dur: 3 + Math.random() * 3,
}));

export default function Hero() {
  const scrollToRegister = () => {
    document.getElementById("register")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToDetails = () => {
    document.getElementById("details")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="hero">
      {/* Animated background blobs */}
      <div className="hero__blob hero__blob--1" />
      <div className="hero__blob hero__blob--2" />
      <div className="hero__blob hero__blob--3" />

      {/* Floating emoji particles */}
      <div className="hero__particles" aria-hidden="true">
        {PARTICLES.map((p) => (
          <span
            key={p.id}
            className="hero__particle"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.dur}s`,
            }}
          >
            {p.emoji}
          </span>
        ))}
      </div>

      <div className="container hero__content">
        <div className="hero__tag">
          <span className="hero__tag-dot" />
          Enrollments Open · July 2026
        </div>

        <h1 className="hero__title">
          Build the future{" "}
          <span className="hero__title-highlight">
            with AI
            <span className="hero__underline" />
          </span>{" "}
          &amp; Robots
        </h1>

        <p className="hero__subtitle">
          A 4-week online summer programme where kids aged 8–14 go from
          "what is code?" to building their own AI projects and robots.
          No prior experience needed — just curiosity.
        </p>

        <div className="hero__pills">
          <span className="hero__pill">🎂 Ages 8–14</span>
          <span className="hero__pill">🗓 4 Weeks</span>
          <span className="hero__pill">💻 Online</span>
          <span className="hero__pill hero__pill--price">₹2,999</span>
        </div>

        <div className="hero__actions">
          <button className="hero__btn-primary" onClick={scrollToRegister}>
            Enroll Now — ₹2,999
          </button>
          <button className="hero__btn-ghost" onClick={scrollToDetails}>
            See what's covered ↓
          </button>
        </div>

        <p className="hero__start">
          <strong>Starts 15 July 2026</strong> · Limited seats available
        </p>
      </div>

      {/* Robot illustration */}
      <div className="hero__illustration" aria-hidden="true">
        <div className="hero__robot">
          <div className="hero__robot-head">
            <div className="hero__robot-eye" />
            <div className="hero__robot-eye" />
          </div>
          <div className="hero__robot-body">
            <div className="hero__robot-screen">AI</div>
          </div>
          <div className="hero__robot-arms">
            <div className="hero__robot-arm hero__robot-arm--left" />
            <div className="hero__robot-arm hero__robot-arm--right" />
          </div>
        </div>
      </div>
    </section>
  );
}
