import React from "react";
import "./WorkshopDetails.css";

const DETAILS = [
  { icon: "🎂", label: "Age Group", value: "8 – 14 Years" },
  { icon: "📅", label: "Duration", value: "4 Weeks" },
  { icon: "💻", label: "Mode", value: "Online (Live)" },
  { icon: "💰", label: "Workshop Fee", value: "₹2,999" },
  { icon: "🚀", label: "Start Date", value: "15 July 2026" },
];

export default function WorkshopDetails() {
  return (
    <section className="details" id="details">
      <div className="container">
        <div className="details__header">
          <span className="section-label">Workshop Details</span>
          <h2 className="section-title">Everything you need to know</h2>
          <p className="section-sub">
            Straightforward answers before you hit enroll — no hidden fine print.
          </p>
        </div>

        <div className="details__grid">
          {DETAILS.map((d) => (
            <div key={d.label} className="details__card">
              <div className="details__card-icon">{d.icon}</div>
              <div className="details__card-text">
                <span className="details__card-label">{d.label}</span>
                <strong className="details__card-value">{d.value}</strong>
              </div>
            </div>
          ))}
        </div>

        <div className="details__about">
          <div className="details__about-text">
            <h3>What is this workshop about?</h3>
            <p>
              This isn't a passive watch-and-listen course. Kids spend the majority of
              their time <em>building</em> — writing their first lines of Python,
              training a small AI model, assembling a simulated robot, and shipping
              a mini-project by week 4.
            </p>
            <p>
              Sessions are live, twice a week, with recordings available. Batch size
              is capped at 20 students so every child gets real instructor attention.
            </p>
            <ul className="details__about-list">
              <li>
                <span className="details__check">✓</span>
                Live sessions every Tuesday &amp; Thursday, 5–7 PM IST
              </li>
              <li>
                <span className="details__check">✓</span>
                Session recordings available for 3 months
              </li>
              <li>
                <span className="details__check">✓</span>
                Certificate of completion issued to all participants
              </li>
              <li>
                <span className="details__check">✓</span>
                Doubt-clearing sessions every Friday
              </li>
              <li>
                <span className="details__check">✓</span>
                Parent progress report at the end of each week
              </li>
            </ul>
          </div>

          <div className="details__timeline">
            <h4>4-Week Breakdown</h4>
            {[
              { week: "Week 1", title: "Code Your First Robot", color: "#8B5CF6" },
              { week: "Week 2", title: "Teach AI to See & Think", color: "#0FCFC5" },
              { week: "Week 3", title: "Build a Smart Machine", color: "#F97316" },
              { week: "Week 4", title: "Launch Your AI Project", color: "#3B0F8C" },
            ].map((w, i) => (
              <div key={i} className="details__week">
                <div className="details__week-marker" style={{ background: w.color }} />
                <div>
                  <span className="details__week-tag">{w.week}</span>
                  <span className="details__week-title">{w.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
