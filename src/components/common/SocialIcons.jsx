/* eslint-disable react/prop-types */
export function TwitterIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 0 0 1.88-2.37 8.59 8.59 0 0 1-2.72 1.04 4.28 4.28 0 0 0-7.29 3.9A12.14 12.14 0 0 1 3.04 4.8a4.28 4.28 0 0 0 1.32 5.71 4.25 4.25 0 0 1-1.94-.54v.05a4.28 4.28 0 0 0 3.43 4.2 4.3 4.3 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.97A8.59 8.59 0 0 1 2 19.13a12.11 12.11 0 0 0 6.56 1.92c7.87 0 12.18-6.52 12.18-12.18 0-.19 0-.37-.01-.56A8.7 8.7 0 0 0 22.46 6Z" />
    </svg>
  );
}

export function DiscordIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19.54 5.33A16.43 16.43 0 0 0 15.48 4a11.34 11.34 0 0 0-.52 1.07 15.16 15.16 0 0 0-5.92 0A11.34 11.34 0 0 0 8.52 4a16.43 16.43 0 0 0-4.06 1.33C1.89 9.21 1.19 13 1.54 16.73a16.64 16.64 0 0 0 4.98 2.53c.4-.55.76-1.13 1.07-1.74a10.7 10.7 0 0 1-1.69-.81c.14-.1.28-.21.41-.32a11.82 11.82 0 0 0 11.38 0c.13.11.27.22.41.32-.54.32-1.11.59-1.69.81.31.61.67 1.19 1.07 1.74a16.64 16.64 0 0 0 4.98-2.53c.41-4.32-.7-8.08-2.92-11.4ZM8.68 14.43c-.98 0-1.79-.91-1.79-2.02s.79-2.02 1.79-2.02c1 0 1.8.91 1.79 2.02 0 1.11-.79 2.02-1.79 2.02Zm6.64 0c-.98 0-1.79-.91-1.79-2.02s.79-2.02 1.79-2.02c1 0 1.8.91 1.79 2.02 0 1.11-.79 2.02-1.79 2.02Z" />
    </svg>
  );
}

export function InstagramIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export default function SocialIcon({ name, className = 'w-5 h-5' }) {
  if (name === 'twitter') return <TwitterIcon className={className} />;
  if (name === 'discord') return <DiscordIcon className={className} />;
  return <InstagramIcon className={className} />;
}
