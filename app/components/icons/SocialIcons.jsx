// Custom SVG social icons used across the site
// Each icon uses currentColor so you can style them with Tailwind text-* classes

import React from "react";

export const GithubIcon = ({ size = 24, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    role="img"
    aria-label="GitHub"
  >
    <circle cx="12" cy="12" r="9" />
    {/* stylized git graph nodes */}
    <circle cx="8" cy="14" r="1.4" fill="currentColor" stroke="none" />
    <circle cx="16" cy="14" r="1.4" fill="currentColor" stroke="none" />
    <circle cx="12" cy="8" r="1.4" fill="currentColor" stroke="none" />
    {/* connections */}
    <path d="M8 14 C10 12, 14 12, 16 14" />
    <path d="M12 8 L12 12" />
  </svg>
);

export const LinkedInIcon = ({ size = 24, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    role="img"
    aria-label="LinkedIn"
  >
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <circle cx="8" cy="9" r="1.3" fill="currentColor" stroke="none" />
    <rect x="7" y="11" width="2.2" height="6" rx="1" fill="currentColor" stroke="none" />
    <path
      d="M13 11.5c1.5 0 3 1 3 3.2V17h-2v-2.1c0-1-.6-1.6-1.5-1.6s-1.5.6-1.5 1.6V17h-2v-5.5h2v.7c.5-.5 1.2-.7 2-.7z"
      fill="currentColor"
      stroke="none"
    />
  </svg>
);

export const HackerRankIcon = ({ size = 24, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    role="img"
    aria-label="HackerRank"
  >
    {/* Hexagon */}
    <polygon points="12,2.5 19,7 19,17 12,21.5 5,17 5,7" />
    {/* H glyph */}
    <rect x="8" y="9" width="2" height="6" rx="0.5" fill="currentColor" stroke="none" />
    <rect x="14" y="9" width="2" height="6" rx="0.5" fill="currentColor" stroke="none" />
    <rect x="10" y="11" width="4" height="2" rx="1" fill="currentColor" stroke="none" />
  </svg>
);

export const TwitterIcon = ({ size = 24, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    role="img"
    aria-label="Twitter"
  >
    <path d="M6 6 L18 18" />
    <path d="M18 6 L6 18" />
  </svg>
);

const SocialIcons = {
  GithubIcon,
  LinkedInIcon,
  HackerRankIcon,
  TwitterIcon,
};

export default SocialIcons;
