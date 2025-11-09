import React from 'react';

type Props = { className?: string };

function ChevronDownSVG({ className = 'stroke-2 stroke-black' }: Props) {
  return (
    <svg
      width='100%'
      height='100%'
      viewBox='0 0 24 24'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}>
      <path d='M6 9L12 15L18 9' strokeLinecap='round' strokeLinejoin='round' />
    </svg>
  );
}

export default ChevronDownSVG;
