export function SignatureSvg({ className = "h-12 w-36" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 74"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        className="hero-signature-path"
        d="M12 52C20 26 35 12 41 18C47 24 27 56 38 56C49 56 66 22 76 24C84 26 65 49 77 49C89 49 102 27 110 29C118 31 107 49 119 47C131 45 144 26 154 27C162 28 152 46 164 44C178 42 192 24 208 26"
        stroke="#FF3B00"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        className="hero-signature-path"
        d="M24 62C74 54 134 50 198 52"
        stroke="#FF3B00"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
