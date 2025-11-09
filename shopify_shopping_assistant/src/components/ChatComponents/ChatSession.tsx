import {
  ChatAssistantResponse,
  ChatMessageGroup,
  ChatMessagesModel,
} from "@/models/ChatModels";
import React, { useEffect, useRef } from "react";
import UserMessage from "./UserMessage";
import AssistantMessage from "./AssistantMessage";
import CTAMessage from "./CTAMessage";
import ChatResultsMessage from "./ChatResultsMessage";
import { MESSAGE_TYPES } from "@/constants/commonConstants";
import ChatbotTypingLottie from "../LottieComponents/ChatbotTypingLottie";
import { ProductInfo } from "@/models/ProductInfoModels";
import LoadingLottie from "../LottieComponents/LoadingLottie";
import CustomImage from "../common/CustomImage";
import { debounceFunction } from "@/utils/helpers";

type Props = {
  assistantName: string;
  assistantInfo: string;
  assistantProfileUrl: string;
  chatMessages: ChatMessageGroup[];
  message: string;
  chatId: string;
  loading: boolean;
  isChatLoading: boolean;
  loadingText: string;
  selectedChatAssistant: ChatAssistantResponse | undefined;

  handleCTAClick(value: string): void;
  setMessage: React.Dispatch<React.SetStateAction<string>>;
  handleSendMessage(message: string, chatId: string): Promise<void>;
  handleShowProducts: (products: ProductInfo[]) => void;
};

function ChatSession({
  chatMessages,
  assistantName,
  assistantInfo,
  assistantProfileUrl,
  message,
  chatId,
  loading,
  isChatLoading,
  loadingText,
  selectedChatAssistant,

  handleCTAClick,
  handleShowProducts,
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
  }, [chatMessages]);

  return (
    <div className={`flex-1 flex flex-col overflow-hidden`}>
      <div className={`flex gap-[12px] flex-wrap`}>
        <div className={`flex-1`}>
          {!selectedChatAssistant ? (
            <div>
              <LoadingLottie lottieClassName={`h-[32px] w-[48px]`} />
            </div>
          ) : (
            <div className={`flex gap-[12px]`}>
              <div
                className={`w-[42px] h-[42px] shrink-0 flex justify-center items-center rounded-full overflow-hidden relative`}
              >
                <CustomImage
                  alt="image"
                  src={selectedChatAssistant?.profile_image}
                  // fill
                  className={`h-[42px] w-[42px] object-cover`}
                />
              </div>

              <div className={`flex-1`}>
                <div>
                  <p className={`text-[16px] font-semibold`}>
                    {selectedChatAssistant?.name}{" "}
                  </p>
                  <div
                    className={`text-[12px] font-normal leading-[0.8] flex w-fit items-center gap-[8px]`}
                  >
                    <div className={`line-clamp-1 leading-[1]`}>
                      {selectedChatAssistant?.role}{" "}
                    </div>
                    <div className={`gap-[4px] items-center md:flex hidden`}>
                      <div
                        className={`w-[8px] h-[8px] bg-green-600 rounded-full`}
                      />
                      <div className={`text-gray-600`}>Online</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className={`flex px-[12px] h-fit py-[4px] rounded-full bg-black`}>
          <p className={`text-[12px] text-white font-medium truncate`}>
            Premium Stylist
          </p>
        </div>
      </div>

      <div
        ref={chatBoardRef}
        className={`flex-1 flex flex-col gap-[32px] py-[8px] overflow-y-scroll scrollbar-hide scroll-smooth mt-[8px]`}
      >
        {chatMessages?.map?.((msgGrp, grpIndex) => {
          return (
            <div
              key={`msg-group-${msgGrp?.msg_grp_id}-${grpIndex}`}
              className={` flex flex-col gap-[8px]`}
            >
              {msgGrp?.messages?.map?.(
                (message: ChatMessagesModel, index: number) => {
                  return (
                    <div key={`chat-message-index-${index}-${message?.id}`}>
                      {message?.role === "User" ? (
                        <div className={`flex justify-end`}>
                          <UserMessage message={message} />
                        </div>
                      ) : ["ai_message", "follow_up"]?.includes(
                          message?.type,
                        ) ? (
                        <div className={`flex justify-start`}>
                          <AssistantMessage message={message} />
                        </div>
                      ) : message?.type === "cta" ? (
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
              <ChatbotTypingLottie lottieClassName={`h-[56px] w-[56px]`} />
            </div>
            <div className={`flex items-center line-clamp-1`}>
              <p
                className={`text-[12px] font-semibold text-textLightgray truncate`}
              >
                {loadingText}{" "}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ChatSession;
