import React from 'react';
import Lottie from 'lottie-react';
import lottieLoadingAnimation from '@/assets/lottie/loading.json';

type Props = { lottieClassName?: string };

function LoadingLottie({ lottieClassName = '' }: Props) {
  return (
    <div>
      <Lottie
        className={lottieClassName}
        animationData={lottieLoadingAnimation}
      />
    </div>
  );
}

export default LoadingLottie;
