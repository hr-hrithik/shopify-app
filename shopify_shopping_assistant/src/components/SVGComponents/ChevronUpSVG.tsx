import React from 'react';

type Props = { className?: string };

function ChevronUpSVG({ className = 'stroke-2 stroke-black' }: Props) {
  return (
    <svg
      width='100%'
      height='100%'
      viewBox='0 0 24 24'
      fill='none'
      className={className}
      xmlns='http://www.w3.org/2000/svg'>
      <path d='M18 15L12 9L6 15' strokeLinecap='round' strokeLinejoin='round' />
    </svg>
  );
}

export default ChevronUpSVG;
