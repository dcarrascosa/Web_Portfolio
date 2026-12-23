const Logo = ({ className }: { className?: string }) => (
  <svg viewBox="20 12 90 96" className={className} role="img" aria-label="David Carrascosa Bolaños">
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M20,12 H62 A48,48 0 0 1 62,108 H20 Z M37,29 V91 H62 A31,31 0 0 0 62,29 Z"
    />
    <path
      className="fill-primary"
      d="M79.3,85.7 A31,31 0 0 1 37,78.3 L37,41.7 A31,31 0 0 1 79.3,34.3 L71.5,45.9 A17,17 0 1 0 71.5,74.1 Z"
    />
  </svg>
);

export default Logo;
