import React from 'react';

type Props = { className?: string };

export default function Hamburger({ className = 'stroke-black' }: Props) {
  return (
    <svg
      width='100%'
      height='100%'
      viewBox='0 0 24 24'
      className={className}
      xmlns='http://www.w3.org/2000/svg'>
      <path
        d='M3 12H21M3 6H21M3 18H21'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
}
