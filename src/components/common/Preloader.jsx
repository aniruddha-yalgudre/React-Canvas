/* eslint-disable react/prop-types */
import { useEffect, useState } from 'react';

const CIRCULAR_TEXT = 'HAVE FUN TOGETHER - HAVE FUN TOGETHER - ';

export default function Preloader({ isLoaded }) {
  const [fadingOut, setFadingOut] = useState(false);
  const [unmounted, setUnmounted] = useState(false);

  useEffect(() => {
    if (!isLoaded) return undefined;

    const fadeTimer = setTimeout(() => {
      setFadingOut(true);
    }, 120);

    const unmountTimer = setTimeout(() => {
      setUnmounted(true);
    }, 850);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(unmountTimer);
    };
  }, [isLoaded]);

  if (unmounted) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading CyberFiction experience"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-brand-pureWhite transition-opacity duration-700 ease-out ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative flex h-32 w-32 sm:h-36 sm:w-36 items-center justify-center">
        {/* Rotating circular text ring */}
        <svg
          viewBox="0 0 160 160"
          aria-hidden="true"
          className="h-full w-full cf-spin-slow select-none"
        >
          <defs>
            <path
              id="cf-preloader-circle"
              d="M 80, 80 m -56, 0 a 56,56 0 1,1 112,0 a 56,56 0 1,1 -112,0"
            />
          </defs>
          <text
            fill="#111111"
            fontSize="10.5"
            fontWeight="700"
            letterSpacing="1.6"
            className="font-sans uppercase"
          >
            <textPath
              href="#cf-preloader-circle"
              startOffset="0%"
              textLength="342"
              lengthAdjust="spacing"
            >
              {CIRCULAR_TEXT}
            </textPath>
          </text>
        </svg>

        {/* Centered spinning CyberFiction * star mark */}
        <svg
          viewBox="0 0 200 200"
          fill="none"
          aria-hidden="true"
          className="absolute h-11 w-11 sm:h-12 sm:w-12 cf-spin-reverse-slow"
        >
          <path
            fill="#111111"
            d="M85.087 196v-80.513L9.223 140.369 0 111.717l75.86-24.881L28.98 21.7 53.114 4 100 69.14 146.886 4l24.135 17.7-46.882 65.136L200 111.717l-9.223 28.652-75.864-24.882V196H85.087z"
          />
        </svg>
      </div>
    </div>
  );
}
