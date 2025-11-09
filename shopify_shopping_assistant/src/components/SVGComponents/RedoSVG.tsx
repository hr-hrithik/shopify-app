import React from 'react';

type Props = { className?: string };

function RedoSVG({ className = 'stroke-2 stroke-black' }: Props) {
  return (
    <svg
      width='100%'
      height='100%'
      viewBox='0 0 24 24'
      fill='none'
      className={className}
      xmlns='http://www.w3.org/2000/svg'>
      <path
        d='M21 9H7.5C5.01472 9 3 11.0147 3 13.5C3 15.9853 5.01472 18 7.5 18H12M21 9L17 5M21 9L17 13'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
}

export default RedoSVG;
