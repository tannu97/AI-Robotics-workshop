import React from "react";
import { useEnquiryForm } from "../hooks/useEnquiryForm";
import "./RegistrationForm.css";

function InputField({ label, name, type = "text", placeholder, value, onChange, onBlur, error, touched }) {
  return (
    <div className={`reg-form__field ${error && touched ? "reg-form__field--error" : ""}`}>
      <label className="reg-form__label" htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        className="reg-form__input"
        autoComplete={name === "email" ? "email" : name === "phone" ? "tel" : "name"}
      />
      {error && touched && (
        <span className="reg-form__error" role="alert">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <circle cx="6" cy="6" r="5.5" stroke="currentColor"/>
            <path d="M6 4v3M6 8.5v.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
          </svg>
          {error}
        </span>
      )}
    </div>
  );
}

export default function RegistrationForm() {
  const {
    fields, errors, touched, status, serverMessage,
    handleChange, handleBlur, handleSubmit, reset
  } = useEnquiryForm();

  return (
    <section className="reg" id="register">
      <div className="container">
        <div className="reg__layout">

          {/* Left: pitch */}
          <div className="reg__pitch">
            <span className="section-label">Register Now</span>
            <h2 className="reg__pitch-title">
              Save your child's<br />seat today
            </h2>
            <p className="reg__pitch-sub">
              Fill in the form and our team will confirm your registration
              within 24 hours with payment details and the onboarding guide.
            </p>

            <div className="reg__pitch-facts">
              {[
                { icon: "🗓", text: "Starts 15 July 2026" },
                { icon: "👶", text: "Ages 8 – 14 only" },
                { icon: "🔒", text: "Batch capped at 20 kids" },
                { icon: "💸", text: "Full refund after week 1" },
              ].map((f, i) => (
                <div key={i} className="reg__pitch-fact">
                  <span>{f.icon}</span>
                  <span>{f.text}</span>
                </div>
              ))}
            </div>

            <div className="reg__pitch-urgency">
              <span className="reg__urgency-dot" />
              <span>
                <strong>14 seats already taken.</strong> Only 6 left for this batch.
              </span>
            </div>
          </div>

          {/* Right: form */}
          <div className="reg__form-wrap">
            {status === "success" ? (
              <div className="reg__success">
                <div className="reg__success-icon">🎉</div>
                <h3>You're in!</h3>
                <p>{serverMessage}</p>
                <p className="reg__success-note">
                  Check your inbox — we'll send a confirmation email with all details.
                </p>
                <button className="reg__success-back" onClick={reset}>
                  Register another child
                </button>
              </div>
            ) : (
              <form className="reg-form" onSubmit={handleSubmit} noValidate>
                <div className="reg-form__head">
                  <h3>Workshop Registration</h3>
                  <p>Free enquiry — no payment needed yet</p>
                </div>

                {status === "error" && (
                  <div className="reg-form__server-error" role="alert">
                    <strong>Oops —</strong> {serverMessage}
                  </div>
                )}

                <InputField
                  label="Parent / Child's Name"
                  name="name"
                  placeholder="e.g. Priya Sharma"
                  value={fields.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={errors.name}
                  touched={touched.name}
                />

                <InputField
                  label="Email Address"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={fields.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={errors.email}
                  touched={touched.email}
                />

                <InputField
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  placeholder="10-digit mobile number"
                  value={fields.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={errors.phone}
                  touched={touched.phone}
                />

                <button
                  type="submit"
                  className="reg-form__submit"
                  disabled={status === "loading"}
                >
                  {status === "loading" ? (
                    <span className="reg-form__loading">
                      <span className="reg-form__spinner" />
                      Sending your enquiry…
                    </span>
                  ) : (
                    "Send Enquiry — It's Free"
                  )}
                </button>

                <p className="reg-form__note">
                  By registering, you agree to our terms. We won't spam you — ever.
                </p>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
