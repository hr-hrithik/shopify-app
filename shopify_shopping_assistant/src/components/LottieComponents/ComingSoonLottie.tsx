import React from 'react';
import Lottie from 'lottie-react';
import lottieLoadingAnimation from '@/assets/lottie/coming_soon.json';

type Props = { lottieClassName?: string };

function ComingSoonLottie({ lottieClassName = '' }: Props) {
  return (
    <div>
      <Lottie
        className={lottieClassName}
        animationData={lottieLoadingAnimation}
      />
    </div>
  );
}

export default ComingSoonLottie;
