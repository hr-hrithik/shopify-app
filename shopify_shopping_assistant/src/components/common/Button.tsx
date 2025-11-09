import React, { ReactNode } from 'react';

type Props = {
  title?: string;
  children?: ReactNode;
  handleOnClick: () => void;
};

function Button({ title = 'Click', children, handleOnClick }: Props) {
  return (
    <button
      onClick={handleOnClick}
      className={`bg-indigo-600 h-[48px] rounded-sm px-[16px] py-[8px] cursor-pointer hover:bg-indigo-600/90 active:bg-indigo-600`}>
      {!!children ? (
        children
      ) : (
        <div>
          <p className={`text-white font-semibold text-[14px]`}>{title} </p>
        </div>
      )}
    </button>
  );
}

export default Button;
