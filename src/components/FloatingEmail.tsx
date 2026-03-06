import React from "react";

export default function FloatingEmail() {
  return (
    <a
      href="mailto:gakhrn@gmail.com"
      className="fixed bottom-6 left-6 bg-brand-600 hover:bg-brand-700 text-white p-4 rounded-full shadow-lg z-50 transition-transform hover:scale-110"
      aria-label="Email us"
    >
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    </a>
  );
}