import { generateUUID } from '@/utils/helpers';
import React from 'react';

type Props = {
  cta: string[];
  handleCTAClick: (value: string) => void;
};

function CTAMessage({ cta, handleCTAClick }: Props) {
  return (
    <div
      className={`flex flex-wrap gap-[8px] max-w-[348px] md:max-w-[360px] mx-[4px]`}>
      {cta?.map?.((item, index) => {
        return (
          <div
            onClick={() => {
              handleCTAClick(item);
            }}
            className={`bg-white flex gap-2 items-center justify-center px-3 py-1 rounded-3xl border border-gray-200/30 hover:border-gray-500 cursor-pointer hover:bg-gray-50/80 hover:shadow-[0_2px_8px_-2px_rgba(0,0,0,0.08)] hover:scale-[1.02] transition-all duration-200 ease-out active:scale-[0.98] active:shadow-[0_1px_4px_-1px_rgba(0,0,0,0.12)]`}
            key={`cta-item-${generateUUID(4)}-${index}`}>
            <p
              className={`"font-normal leading-[18px] text-[#404045] text-[11px] text-center whitespace-nowrap"`}>
              {item}{' '}
            </p>
          </div>
        );
      })}
    </div>
  );
}

export default CTAMessage;
