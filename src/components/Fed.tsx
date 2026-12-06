/**
 * Fed, drawn from simple shapes.
 * Placeholder until the Figma export replaces it (keep the same viewBox ratio).
 */
export function Fed() {
  return (
    <svg className="fed" viewBox="0 0 120 140" aria-hidden="true">
      {/* torso */}
      <rect x="25" y="70" width="70" height="62" rx="26" fill="#D9D9D9" />
      {/* head */}
      <circle cx="60" cy="50" r="40" fill="#857A61" />
      {/* eyes */}
      <circle cx="46" cy="48" r="5" fill="#2B251D" />
      <circle cx="74" cy="48" r="5" fill="#2B251D" />
      {/* smile */}
      <path
        d="M50 62 Q60 70 70 62"
        stroke="#2B251D"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
