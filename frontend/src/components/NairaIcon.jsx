const NairaIcon = ({ size = 24, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M6 4v16" />
    <path d="M18 4v16" />
    <path d="M6 4l12 16" />
    <path d="M6 9h12" />
    <path d="M6 15h12" />
  </svg>
);

export default NairaIcon;