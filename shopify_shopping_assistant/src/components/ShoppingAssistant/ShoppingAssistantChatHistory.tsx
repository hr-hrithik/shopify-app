import React, { useEffect, useState } from "react";
import { useShoppingContextProvider } from "./ShoppingAssistant";
import { ApiController } from "@/ApiController/ApiController";
import { handleAPIResponse } from "@/utils/helpers";
import ShoppingAssistantChatSessionCard from "@/components/ShoppingAssistant/ShoppingAssistantChatSessionCard";
import LoadingLottie from "@/components/LottieComponents/LoadingLottie";
import { ChatMessageGroup } from "@/models/ChatModels";
import { SHOPPING_ASSISTANT_BOTTOM_NAV_ITEMS } from "@/constants/commonConstants";

type Props = {};

function ShoppingAssistantChatHistory({}: Props) {
  const {
    userChatSessions,
    setUserChatSessions,
    userInfo,
    setSelectedNavItem,
    setChatSession,
    getAssistantInfo,
    chatAssistants,
    selectedChatAssistant,
  } = useShoppingContextProvider();

  const [loading, setLoading] = useState<boolean>(false);

  async function getUserChatSessions() {
    if (userInfo?.user_id) {
      setLoading(true);
      const apiResponse = await ApiController.getUserChatSessions(
        userInfo?.user_id,
      );
      handleAPIResponse({
        apiResponse: apiResponse,
        handleSuccess: () => {
          const data: any = apiResponse?.data;
          const chat_sessions = data?.chat_sessions;
          if (chat_sessions instanceof Array) {
            setUserChatSessions(chat_sessions);
          }
        },
      });

      setLoading(false);
    }
  }

  async function getChatSession(chatId: string) {
    if (chatId) {
      const apiResponse = await ApiController.getChatSession(chatId);
      handleAPIResponse({
        apiResponse: apiResponse,
        handleSuccess: () => {
          const data: any = apiResponse?.data;
          if (data?.processed_chat instanceof Array) {
            const processedChat: ChatMessageGroup[] = data?.processed_chat;
            const assistant_id: string = data?.assistant_id;

            if (typeof assistant_id === "string") {
              setChatSession({
                assistant:
                  getAssistantInfo(assistant_id) || selectedChatAssistant,
                chatId: chatId,
                messages: processedChat,
              });

              setSelectedNavItem(SHOPPING_ASSISTANT_BOTTOM_NAV_ITEMS.CHAT);
            }
          }
        },
      });
    }
  }

  function handleSelectSession(ch_id: string) {
    getChatSession(ch_id);
  }

  useEffect(() => {
    getUserChatSessions();
  }, []);

  return (
    <div className={`flex-1 w-full flex flex-col overflow-hidden px-4`}>
      <div
        className={`flex-1 overflow-y-scroll scrollbar-hide flex flex-col gap-[12px] mt-[16px] p-1`}
      >
        {loading && !userChatSessions?.length ? (
          <div className={`w-full h-full flex justify-center items-center`}>
            <LoadingLottie lottieClassName={`h-[64px]`} />
          </div>
        ) : (
          userChatSessions?.map?.((sessionInfo, index) => (
            <div
              onClick={() => {
                handleSelectSession(sessionInfo?.ch_id);
              }}
              key={`session-${index}-${sessionInfo?.ch_id}`}
            >
              <ShoppingAssistantChatSessionCard sessionInfo={sessionInfo} />
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ShoppingAssistantChatHistory;
