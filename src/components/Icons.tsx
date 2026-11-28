import React, { useState } from 'react';

export function MsIcon({
  name,
  className = '',
  filled = false,
}: {
  name: string;
  className?: string;
  filled?: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      className={`material-symbols-outlined ${filled ? 'material-symbols-filled' : ''} ${className}`}
    >
      {name}
    </span>
  );
}

export function EduSphereLogo({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="11" fill="#070235" />
      <circle cx="20" cy="20" r="11" stroke="#316bf3" strokeWidth="2.2" />
      <path
        d="M12 21.5C15.2 17.5 24.8 17.5 28 21.5"
        stroke="#dbe1ff"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M20 9.5L26 14.5L20 18.5L14 14.5L20 9.5Z"
        fill="#ffb95f"
      />
      <circle cx="20" cy="25.5" r="2.2" fill="#ffffff" />
    </svg>
  );
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackIcon = 'image',
  fallbackTitle,
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
  fallbackTitle?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-surface-container to-surface-container-high text-secondary p-2 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <MsIcon name={fallbackIcon} className="text-[22px] opacity-80" />
        {fallbackTitle && (
          <span className="text-[10px] font-semibold text-primary mt-1 line-clamp-2">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
