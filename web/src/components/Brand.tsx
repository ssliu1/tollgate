// The mark is an open toll barrier. Same drawing as public/favicon.svg and docs/assets/logo.svg.
export default function Brand() {
  return (
    <span className="brand">
      <svg viewBox="0 0 32 32" width={26} height={26} aria-hidden="true">
        <rect x="1" y="1" width="30" height="30" rx="7" fill="#00694b" stroke="#fff" strokeWidth="1.6" />
        <path d="M9.5 25V14.5" stroke="#fff" strokeWidth="4.4" />
        <path d="M9.5 18.5 26 7.5" stroke="#fff" strokeWidth="3.6" />
        <path d="m15.2 14.7 3-2M21.2 10.7l2.6-1.7" stroke="#e5382b" strokeWidth="3.6" />
        <path d="M5.8 25h7.4" stroke="#fff" strokeWidth="2.4" />
      </svg>
      TollGate
    </span>
  );
}
