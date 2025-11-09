import { ProductInfo } from '@/models/ProductInfoModels';
import React, { useEffect, useRef, useState } from 'react';
import ProductCards from '../Products/ProductCards';
import { CHAT_RESULTS_CONSTANTS } from '@/constants/UIConstants';
import CloseSVG from '../SVGComponents/CloseSVG';

type Props = {
  results: ProductInfo[];
  showCloseButton?: boolean;
  handleCloseButton?: () => void;
};

const gridClasses =
  'md:grid-cols-1 md:grid-cols-2 md:grid-cols-3 md:grid-cols-4 md:grid-cols-5 md:grid-cols-6';

function ChatResults({
  results,
  handleCloseButton,
  showCloseButton = false,
}: Props) {
  const resultsBoardRef = useRef<HTMLDivElement>(null);
  const [gridLayout, setGridLayout] = useState<string>('');

  function calculateDynamicCards() {
    const minCardWidth = 176;
    const gapBetweenCards = 16;
    let numCards = Math.floor(
      ((resultsBoardRef?.current?.clientWidth || 0) + gapBetweenCards) /
        (minCardWidth + gapBetweenCards),
    );
    setGridLayout(`grid-cols-${numCards}`);
  }

  useEffect(() => {
    if (resultsBoardRef?.current) {
      const resizeObserver = new ResizeObserver(entries => {
        for (let entry of entries) {
          const newWidth = entry.contentRect.width;
          calculateDynamicCards();
        }
      });

      resizeObserver.observe(resultsBoardRef?.current);
    }
  }, [resultsBoardRef?.current]);

  return (
    <div
      ref={resultsBoardRef}
      className={`py-3 flex-1 flex flex-col overflow-hidden bg-chatResultsBackground`}>
      <div className={`px-4`}>
        {!!results?.length && (
          <div className={`flex gap-[8px] items-start`}>
            <div className={`flex-1`}>
              <p className={`text-[16px] font-semibold`}>
                {`${results?.length || 0} curated results for you`}{' '}
              </p>
              <p className={`text-[12px] font-normal text-textLightgray`}>
                {CHAT_RESULTS_CONSTANTS.poweredby}{' '}
              </p>
            </div>

            <div
              onClick={() => {
                handleCloseButton && handleCloseButton();
              }}
              className={`w-[24px] h-[24px] flex justify-center items-center relative cursor-pointer`}>
              <CloseSVG className={`stroke-2 stroke-black`} />
            </div>
          </div>
        )}
      </div>

      <div
        className={`px-4 my-[12px] py-[4px] flex-1 overflow-y-scroll scrollbar-hide`}>
        {!!results?.length ? (
          <div
            className={`grid grid-cols-2 md:flex gap-[16px] flex-wrap ${
              !!gridLayout ? `md:grid md:${gridLayout}` : 'md:flex gap-[16px]'
            }`}>
            {results?.map?.((item, index) => {
              return (
                <div
                  key={`product-${item.source_id}-${index}`}
                  className={`flex-1`}>
                  <ProductCards productInfo={item} />
                </div>
              );
            })}
          </div>
        ) : (
          <div
            className={`flex w-full h-full relative justify-center items-center`}>
            <div>{/* <p>Your results will appear here</p> */}</div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ChatResults;
