import React from 'react';
import LoadingLottie from '../LottieComponents/LoadingLottie';

type Props = {};

function Loading({}: Props) {
  return (
    <div
      className={`absolute w-full h-full left-0 top-0 z-20 flex justify-center items-center bg-white/25`}>
      <LoadingLottie lottieClassName={`h-[64px]`} />
    </div>
  );
}

export default Loading;
