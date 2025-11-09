import React from 'react';

type Props = { className?: string };

export default function CloseSVG({ className = 'stroke-black' }: Props) {
  return (
    <svg
      width='100%'
      height='100%'
      viewBox='0 0 24 24'
      className={className}
      xmlns='http://www.w3.org/2000/svg'>
      <path
        d='M17 7L7 17M7 7L17 17'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
}
