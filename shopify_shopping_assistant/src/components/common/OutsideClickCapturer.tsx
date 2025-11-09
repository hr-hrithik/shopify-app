import React, { ReactNode, useEffect, useRef } from 'react';

type Props = {
  children: ReactNode;
  className?: string;
  handleOutsideClick: () => void;
};

function OutsideClickCapturer({
  children,
  className,
  handleOutsideClick,
}: Props) {
  const outsideDivRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClickListener(event: MouseEvent) {
      if (!outsideDivRef?.current?.contains(event?.target as Node)) {
        handleOutsideClick && handleOutsideClick();
      }
    }

    if (outsideDivRef?.current) {
      window.addEventListener('click', handleOutsideClickListener);
    }

    return () => {
      window.removeEventListener('click', handleOutsideClickListener);
    };
  }, []);

  return (
    <div ref={outsideDivRef} className={`${className}`}>
      {children}
    </div>
  );
}

export default OutsideClickCapturer;
