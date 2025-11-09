import React, { useEffect, useRef, useState } from "react";
import LoadingLottie from "../LottieComponents/LoadingLottie";

type Props = {
  src: string;
  alt: string;
  className?: string;
};

function CustomImage({ src, alt, className, ...props }: Props) {
  const isLoaded = useRef<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isFailed, setIsFailed] = useState<boolean>(false);

  useEffect(() => {
    if (src) {
      if (isLoaded.current === false) {
        setIsLoading(true);
      }
      setIsFailed(false);
    }
  }, [src]);

  return (
    <div className="w-full h-full absolute overflow-hidden">
      {" "}
      {/* Added overflow-hidden */}
      {isFailed || !(typeof src === "string" && src?.length) ? (
        <div className="w-full h-full flex items-center justify-center">
          <p className="text-[10px] font-medium">No image</p>
        </div>
      ) : (
        <img
          src={src}
          key={src}
          alt={alt}
          className={`w-full h-full ${className || ""}`}
          {...props}
          onLoad={() => {
            isLoaded.current = true;
            setIsLoading(false);
          }}
          onError={() => {
            setIsFailed(true);
            setIsLoading(false);
          }}
        />
      )}
      {isLoading && !isFailed && (
        <div className="absolute inset-0 flex justify-center items-center bg-gray-100/50">
          <LoadingLottie lottieClassName="h-[24px]" />
        </div>
      )}
    </div>
  );
}

export default CustomImage;
