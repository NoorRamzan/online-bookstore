// src/Component/Heading.jsx
import React from "react";

const Heading = ({ text, className = "", align = "left" }) => {
  // Tailwind doesn't accept dynamic class names like text-${align}, so we use logic:
  const alignmentClass =
    align === "center"
      ? "text-center"
      : align === "right"
      ? "text-right"
      : "text-left";

  return (
    <h2
      className={`text-4xl font-bold text-[#2d2a8c] ${alignmentClass} mb-6 ${className}`}
    >
      {text}
    </h2>
  );
};

export default Heading;

