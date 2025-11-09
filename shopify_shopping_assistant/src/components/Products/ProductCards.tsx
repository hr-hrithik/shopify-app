import { ProductInfo } from "@/models/ProductInfoModels";
import StarSVG from "../SVGComponents/StarSVG";
import CartSVG from "../SVGComponents/CartSVG";
import CameraSVG from "../SVGComponents/CameraSVG";
import { toast } from "react-toastify";
import { TOAST_MESSAGES } from "@/constants/UIConstants";
import CustomImage from "../common/CustomImage";
import React, { useState } from "react";

type Props = {
  productInfo: ProductInfo;
};

function ProductCards({ productInfo }: Props) {
  function handleProductUrlClick() {
    window.open(productInfo?.source_url);
  }

  return (
    <div
      key={productInfo?.id}
      onClick={handleProductUrlClick}
      className={`
        w-full min-w-[176px] max-w-[232px] bg-white rounded-xl 
        border border-gray-200 shadow-sm
        cursor-pointer overflow-hidden 
        transition-all duration-200 ease-out
        hover:-translate-y-1 hover:shadow-lg hover:border-gray-300
        flex flex-col group h-full
      `}
    >
      <div className={`w-full aspect-[1.46/1] relative bg-gray-200`}>
        <CustomImage
          key={productInfo?.id}
          alt="product image"
          // fill="true"
          src={productInfo?.images?.[0]?.url}
          className={`group-hover:scale-110 object-cover transition-all duration-300 relative`}
        />

        <div
          onClick={(event) => {
            event?.stopPropagation();
          }}
          className={`flex gap-[8px] h-[48px] px-[8px] items-center bg-gradient-to-t from-black/60 via-black/40 to-transparent absolute bottom-[-4px] md:bottom-[-48px] group-hover:bottom-[-4px] w-full left-0 z-0 transition-all duration-300`}
        >
          <div className={`flex-1`}>
            <button
              className={`bg-white rounded-md w-full flex justify-center items-center py-[6px] hover:bg-white/90 cursor-pointer`}
            >
              <div className={`flex gap-[6px] items-center`}>
                <div
                  className={`w-[18px] h-[18px] flex justify-center items-center relative`}
                >
                  <CartSVG className={`stroke-black stroke-2`} />
                </div>
                <p className={`text-[12px] font-semibold`}>Buy</p>
              </div>
            </button>
          </div>

          <div className={`flex-1 group`}>
            <button
              onClick={() => {
                toast.success(TOAST_MESSAGES.comingSoon, {
                  toastId: `${TOAST_MESSAGES.comingSoon}-try-on`,
                });
              }}
              className={` rounded-md w-full flex justify-center items-center py-[6px] outline outline-white text-white hover:bg-white hover:text-black cursor-pointer group/tryOn`}
            >
              <div className={`flex gap-[6px] items-center`}>
                <div
                  className={`w-[18px] h-[18px] flex justify-center items-center relative`}
                >
                  <CameraSVG
                    className={`stroke-white stroke-2 w-[16px] h-[16px] group-hover/tryOn:stroke-black`}
                  />
                </div>
                <p className={`text-[12px] font-semibold`}>Try on</p>
              </div>
            </button>
          </div>
        </div>
      </div>

      <div className={`px-[12px] pt-[24px] pb-[12px] bg-white z-1`}>
        <div className={`flex flex-col gap-[2px]`}>
          <p className="flex-1 text-xs font-bold text-textGray leading-snug line-clamp-1">
            {productInfo?.title}
          </p>
          <p className="flex-1 text-[11px] text-textLightgray font-medium leading-snug line-clamp-2">
            {productInfo?.brand}
          </p>
        </div>

        <div className={`mt-[8px] flex gap-[6px] items-center`}>
          <p className="text-[14px] font-semibold text-gray-900">
            {`${productInfo?.price?.currency} ${productInfo?.price?.current}`}
          </p>
          {productInfo?.price?.original !== productInfo?.price?.current && (
            <p className="text-[12px] text-textRed line-through">
              {`${productInfo?.price?.currency} ${productInfo?.price?.original}`}
            </p>
          )}
        </div>

        {/* Ratings & Brand */}
        <div className="mt-3 flex justify-between items-center">
          <div className="flex items-center gap-1.5">
            <div className="w-4 h-4 flex justify-center items-center">
              <StarSVG className="fill-yellow-400 stroke-0" />
            </div>
            {productInfo?.total_reviews ? (
              <p className="text-[12px] font-medium text-gray-700">
                <span className="font-semibold">
                  {productInfo?.avg_reviews_rating}
                </span>
                {` (${productInfo?.total_reviews})`}
              </p>
            ) : (
              <p className="text-[12px] text-gray-400">No rating</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCards;
