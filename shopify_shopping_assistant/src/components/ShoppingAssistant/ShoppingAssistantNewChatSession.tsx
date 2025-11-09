import { API_LOADING_STATUS_ENUMS } from "@/constants/commonConstants";
import React, { useState } from "react";
import LoadingLottie from "../LottieComponents/LoadingLottie";
import { ChatAssistantResponse } from "@/models/ChatModels";
import NewChatTemplateCards from "../ChatComponents/NewChatTemplateCards";
import { useShoppingContextProvider } from "./ShoppingAssistant";

type Props = {
  selectedChatAssistant: ChatAssistantResponse | undefined;
  handleCTAClick(value: string): void;
};

function ShoppingAssistantNewChatSession({
  selectedChatAssistant,
  handleCTAClick,
}: Props) {
  const { userPersonalisationInfo, apiStatus } = useShoppingContextProvider();
  const [showAssistants, setShowAssistants] = useState<boolean>(false);

  return apiStatus?.[API_LOADING_STATUS_ENUMS?.USER_INFO] ? (
    <div className={`flex-1 flex justify-center items-center`}>
      <LoadingLottie lottieClassName={`h-[48px]`} />
    </div>
  ) : (
    <div className={`flex-1 flex flex-col overflow-hidden px-4 mt-4`}>
      <div
        className={`flex-1 flex flex-col items-center overflow-y-scroll scroll-smooth`}
      >
        <div>
          <div>
            <p className={`text-[18px] font-bold text-textGray text-center`}>
              {userPersonalisationInfo?.greeting}
            </p>
          </div>
        </div>

        <div
          className={`mx-[24px] flex flex-col gap-[16px] items-center mt-[16px]`}
        >
          <div className={`text-[12px] font-medium text-gray-600 text-center`}>
            <p>{selectedChatAssistant?.intro} </p>
          </div>
        </div>

        <div className={`mt-8 w-full grid gap-2 p-2`}>
          {userPersonalisationInfo?.chat_templates?.map?.((data, index) => (
            <NewChatTemplateCards
              image={data?.image}
              text={data?.text}
              bgColor={data?.color}
              key={`chat-template-key-${index}`}
              handleClick={() => {
                handleCTAClick(data?.text);
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ShoppingAssistantNewChatSession;
