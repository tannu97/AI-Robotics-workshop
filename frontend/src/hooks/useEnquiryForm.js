import { useState, useCallback } from "react";

const API_BASE = process.env.REACT_APP_API_URL || "";

const validate = (fields) => {
  const errors = {};

  if (!fields.name.trim()) {
    errors.name = "Your name is required";
  } else if (fields.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters";
  } else if (!/^[a-zA-Z\s]+$/.test(fields.name.trim())) {
    errors.name = "Name can only contain letters";
  }

  if (!fields.email.trim()) {
    errors.email = "Email address is required";
  } else if (!/^\S+@\S+\.\S+$/.test(fields.email)) {
    errors.email = "Please enter a valid email";
  }

  if (!fields.phone.trim()) {
    errors.phone = "Phone number is required";
  } else if (!/^[6-9]\d{9}$/.test(fields.phone.trim())) {
    errors.phone = "Enter a valid 10-digit mobile number";
  }

  return errors;
};

export function useEnquiryForm() {
  const [fields, setFields] = useState({ name: "", email: "", phone: "" });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [serverMessage, setServerMessage] = useState("");

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    // Clear error on change once field has been touched
    if (touched[name]) {
      const newErrors = validate({ ...fields, [name]: value });
      setErrors((prev) => ({ ...prev, [name]: newErrors[name] || "" }));
    }
  }, [fields, touched]);

  const handleBlur = useCallback((e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const newErrors = validate(fields);
    setErrors((prev) => ({ ...prev, [name]: newErrors[name] || "" }));
  }, [fields]);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    // Mark all touched
    setTouched({ name: true, email: true, phone: true });
    const newErrors = validate(fields);
    setErrors(newErrors);
    if (Object.values(newErrors).some(Boolean)) return;

    setStatus("loading");
    setServerMessage("");

    try {
      const res = await fetch(`${API_BASE}/api/enquiry`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setStatus("success");
        setServerMessage(data.message || "Registration successful!");
        setFields({ name: "", email: "", phone: "" });
        setTouched({});
      } else if (res.status === 409) {
        setStatus("error");
        setServerMessage(data.message || "You've already registered.");
      } else if (res.status === 422 && data.errors) {
        setStatus("idle");
        const fieldErrors = {};
        data.errors.forEach(({ field, message }) => {
          fieldErrors[field] = message;
        });
        setErrors(fieldErrors);
      } else {
        setStatus("error");
        setServerMessage(data.message || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setServerMessage("Network error. Please check your connection and try again.");
    }
  }, [fields]);

  const reset = useCallback(() => {
    setStatus("idle");
    setServerMessage("");
  }, []);

  return {
    fields,
    errors,
    touched,
    status,
    serverMessage,
    handleChange,
    handleBlur,
    handleSubmit,
    reset,
  };
}
