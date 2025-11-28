import { useRef } from "react";
import "../styles.css";

export default function OTPInput({ value, onChange }) {
  const inputs = useRef([]);

  function handleChange(e, index) {
    const digit = e.target.value.replace(/\D/g, "");

    const newValue =
      value.substring(0, index) + digit + value.substring(index + 1);

    onChange(newValue);

    if (digit && index < 5) {
      inputs.current[index + 1].focus();
    }
  }

  function handleKeyDown(e, index) {
    if (e.key === "Backspace") {
      if (value[index] === "" && index > 0) {
        inputs.current[index - 1].focus();
      }
      const newValue =
        value.substring(0, index) + "" + value.substring(index + 1);
      onChange(newValue);
    }
  }

  return (
    <div className="otp-container">
      {Array.from({ length: 6 }).map((_, i) => (
        <input
          key={i}
          className="otp-input"
          maxLength={1}
          value={value[i] || ""}
          ref={(el) => (inputs.current[i] = el)}
          onChange={(e) => handleChange(e, i)}
          onKeyDown={(e) => handleKeyDown(e, i)}
        />
      ))}
    </div>
  );
}