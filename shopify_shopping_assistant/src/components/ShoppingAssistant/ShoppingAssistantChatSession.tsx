import { ChatSession } from '@/models/ShoppingAssistantModels';
import React, { useEffect, useRef } from 'react';
import CustomImage from '../common/CustomImage';
import { debounceFunction } from '@/utils/helpers';
import { ChatMessagesModel } from '@/models/ChatModels';
import UserMessage from '../ChatComponents/UserMessage';
import AssistantMessage from '../ChatComponents/AssistantMessage';
import CTAMessage from '../ChatComponents/CTAMessage';
import { MESSAGE_TYPES } from '@/constants/commonConstants';
import ChatResultsMessage from '../ChatComponents/ChatResultsMessage';
import { ProductInfo } from '@/models/ProductInfoModels';
import ChatbotTypingLottie from '../LottieComponents/ChatbotTypingLottie';
import { projectImages } from '@/assets/images/projectImages';

type Props = {
  chatSession: ChatSession;
  loading: boolean;
  loadingText: string;

  handleCTAClick(value: string): void;
  handleShowProducts: (products: ProductInfo[]) => void;
};

function ShoppingAssistantChatSession({
  chatSession,
  loading,
  loadingText,

  handleShowProducts,
  handleCTAClick,
}: Props) {
  const timerRef = useRef<any>(null);
  const chatBoardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatBoardRef?.current) {
      debounceFunction({
        timeout: timerRef,
        handlerFunction: () => {
          if (chatBoardRef?.current) {
            chatBoardRef.current.scrollTo({
              top: chatBoardRef.current.scrollHeight || 0,
            });
          }
        },
        delay: 30,
      });
    }
  }, [chatSession?.messages]);

  return (
    <div className={`flex-1 flex flex-col overflow-hidden px-2`}>
      <div
        ref={chatBoardRef}
        className={`flex-1 flex flex-col gap-[32px] py-[8px] overflow-y-scroll scrollbar-hide scroll-smooth mt-[8px]`}>
        {chatSession?.messages?.map?.((msgGrp, grpIndex) => {
          return (
            <div
              key={`msg-group-${msgGrp?.msg_grp_id}-${grpIndex}`}
              className={` flex flex-col gap-[8px]`}>
              {msgGrp?.messages?.map?.(
                (message: ChatMessagesModel, index: number) => {
                  return (
                    <div key={`chat-message-index-${index}-${message?.id}`}>
                      {message?.role === 'User' ? (
                        <div className={`flex justify-end`}>
                          <UserMessage message={message} />
                        </div>
                      ) : ['ai_message', 'follow_up']?.includes(
                          message?.type,
                        ) ? (
                        <div className={`flex justify-start`}>
                          <AssistantMessage message={message} />
                        </div>
                      ) : message?.type === 'cta' ? (
                        <CTAMessage
                          cta={message?.message as string[]}
                          handleCTAClick={handleCTAClick}
                        />
                      ) : message?.type === MESSAGE_TYPES.PRODUCT_RESULTS ? (
                        <ChatResultsMessage
                          handleShowProducts={handleShowProducts}
                          message={message}
                        />
                      ) : undefined}
                    </div>
                  );
                },
              )}
            </div>
          );
        })}

        {loading && (
          <div className={`flex items-center mt-[-24px]`}>
            <div className={`relative`}>
              <ChatbotTypingLottie lottieClassName={`h-[42px] w-[42px]`} />
            </div>
            <div className={`flex items-center line-clamp-1`}>
              <p
                className={`text-[12px] font-semibold text-textLightgray truncate`}>
                {loadingText}{' '}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ShoppingAssistantChatSession;
