import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__logo">⚡ KidRove</span>
          <p>Making technology education accessible, exciting, and real for every child.</p>
        </div>
        <div className="footer__links">
          <a href="mailto:hello@kidrove.com">hello@kidrove.com</a>
          <span>·</span>
          <a href="https://www.kidrove.com" target="_blank" rel="noopener noreferrer">kidrove.com</a>
        </div>
        <p className="footer__copy">© 2026 KidRove. All rights reserved.</p>
      </div>
    </footer>
  );
}
