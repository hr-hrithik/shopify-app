export default function PlusSVG({
  className = `stroke-black`,
}: {
  className?: string;
}) {
  return (
    <svg
      width='100%'
      height='100%'
      viewBox='0 0 24 24'
      className={className}
      xmlns='http://www.w3.org/2000/svg'>
      <path d='M12 5V19M5 12H19' strokeLinecap='round' strokeLinejoin='round' />
    </svg>
  );
}
