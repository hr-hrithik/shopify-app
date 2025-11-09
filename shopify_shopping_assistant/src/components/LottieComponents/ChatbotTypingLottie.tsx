import React from 'react';
import Lottie from 'lottie-react';
import lottieLoadingAnimation from '@/assets/lottie/chatbot_typing.json';

type Props = { lottieClassName?: string };

function ChatbotTypingLottie({ lottieClassName = '' }: Props) {
  return (
    <div>
      <Lottie
        className={lottieClassName}
        animationData={lottieLoadingAnimation}
      />
    </div>
  );
}

export default ChatbotTypingLottie;
