import React from 'react';

type Props = { className?: string };

function UndoSVG({ className = 'stroke-2 stroke-black' }: Props) {
  return (
    <svg
      width='100%'
      height='100%'
      viewBox='0 0 24 24'
      fill='none'
      className={className}
      xmlns='http://www.w3.org/2000/svg'>
      <path
        d='M3 9H16.5C18.9853 9 21 11.0147 21 13.5C21 15.9853 18.9853 18 16.5 18H12M3 9L7 5M3 9L7 13'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
}

export default UndoSVG;
