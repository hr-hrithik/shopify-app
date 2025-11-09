import { ProductInfo } from "@/models/ProductInfoModels";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import CustomImage from "../common/CustomImage";

type Props = {
  results: ProductInfo[];
};

type CollageItemProps = {
  product: ProductInfo;
  overlayText?: string;
  className?: string;
};

function CollageItem({
  product,
  overlayText,
  className = "",
}: CollageItemProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-md bg-gray-100 ${className}`}
    >
      <CustomImage
        alt="product-image"
        src={product?.images?.[0]?.url}
        className="object-cover group-hover:scale-105 transition-all duration-300"
      />

      {overlayText && (
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <span className="text-white font-semibold text-lg">
            {overlayText}
          </span>
        </div>
      )}
    </div>
  );
}

function ResultsCollage({ results }: Props) {
  const [collageResults, setCollageResults] = useState<ProductInfo[]>([]);

  useEffect(() => {
    if (results?.length) {
      setCollageResults(results.slice(0, 4));
    }
  }, [results]);

  if (collageResults?.length === 1) {
    return (
      <div className={`p-2 aspect-[4/3]`}>
        <CollageItem product={collageResults[0]} className="w-full h-full" />
      </div>
    );
  }

  if (collageResults?.length === 2) {
    return (
      <div className={`p-2 aspect-[4/3] grid grid-cols-2 gap-[8px]`}>
        {collageResults?.slice(0, 2)?.map?.((product, i) => (
          <CollageItem key={i} product={product} />
        ))}
      </div>
    );
  }

  if (collageResults?.length === 3) {
    return (
      <div className={`p-2 aspect-[4/3] grid grid-cols-2 gap-[8px]`}>
        <div className="grid grid-rows-2 gap-[8px]">
          {collageResults?.slice?.(0, 2)?.map?.((product, i) => (
            <CollageItem key={i} product={product} />
          ))}
        </div>
        <CollageItem product={results[2]} />
      </div>
    );
  }

  return (
    <div className={`p-2 aspect-[4/3] relative`}>
      <div className={`grid grid-cols-2 aspect-[4/3] gap-[8px]`}>
        {collageResults?.map?.((product, index) => {
          const isLast = index === 3;
          const remaining = results?.length - 3;

          return (
            <CollageItem
              key={index}
              product={product}
              overlayText={
                isLast && remaining > 0 ? `+${remaining}` : undefined
              }
            />
          );
        })}
      </div>
    </div>
  );
}

export default ResultsCollage;
