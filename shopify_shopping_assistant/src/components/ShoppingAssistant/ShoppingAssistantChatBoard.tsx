import {
  ChatAssistantResponse,
  ChatMessageGroup,
  ChatMessagesModel,
  CreateChatSessionRequest,
} from "@/models/ChatModels";
import { ChatSession } from "@/models/ShoppingAssistantModels";
import React, { useEffect, useState } from "react";
import ShoppingAssistantNewChatSession from "./ShoppingAssistantNewChatSession";
import ShoppingAssistantChatSession from "./ShoppingAssistantChatSession";
import ChatTextArea from "@/components/ChatComponents/ChatTextArea";
import {
  deepCopy,
  fetchStreamingAPI,
  generateUUID,
  getCurrentFormattedDateTime,
  getLocalStorageValue,
  handleAPIResponse,
  setLocalStorageValue,
} from "@/utils/helpers";
import {
  LOCAL_STORAGE_CONSTANTS,
  MESSAGE_TYPES,
} from "@/constants/commonConstants";
import { ApiEndpoints } from "@/ApiController/ApiConfig";
import { useShoppingContextProvider } from "./ShoppingAssistant";
import { ApiController } from "@/ApiController/ApiController";
import { TOAST_MESSAGES } from "@/constants/UIConstants";
import { projectImages } from "@/assets/images/projectImages";
import { ProductInfo } from "@/models/ProductInfoModels";
import ChatResults from "../ChatComponents/ChatResults";

type Props = {
  selectedChatAssistant: ChatAssistantResponse | undefined;
  chatSession: ChatSession | null;
  setChatSession: React.Dispatch<React.SetStateAction<ChatSession | null>>;
};

function ShoppingAssistantChatBoard({
  selectedChatAssistant,
  chatSession,
  setChatSession,
}: Props) {
  const { userInfo } = useShoppingContextProvider();
  const [loading, setLoading] = useState<boolean>(false);
  const [message, setMessage] = useState<string>("");
  const [productResults, setProductResults] = useState<ProductInfo[]>([]);

  const [loadingText, setLoadingText] = useState<string>("");

  async function handleCreateChatSession(chatId: string) {
    const userId = userInfo?.user_id;
    if (
      typeof userId === "string" &&
      typeof chatId === "string" &&
      typeof selectedChatAssistant?.id === "string" &&
      userId &&
      chatId
    ) {
      const payload: CreateChatSessionRequest = {
        user_id: userId as string,
        ch_id: chatId,
        assistant_id: selectedChatAssistant?.id,
      };

      const apiResponse = await ApiController.createChatSession(payload);
      handleAPIResponse({
        apiResponse: apiResponse,
        handleSuccess: () => {},
        handleError: () => {
          alert(apiResponse?.message || TOAST_MESSAGES.somethingWentWrong);
        },
      });
    } else {
      console.error("Failed to create chat session");
    }
  }

  function getStructuredMessage({
    type,
    message,
    role,
    id,
  }: {
    type: MESSAGE_TYPES;
    message: string;
    role: "Assistant" | "User";
    id?: string;
  }): ChatMessagesModel {
    const structuredMessage: ChatMessagesModel = {
      type: type,
      message: message,
      role: role,
      id: id ?? generateUUID(),
      message_time: getCurrentFormattedDateTime(),
    };
    return structuredMessage;
  }

  async function sendMessage(msg: string) {
    setLoading(true);

    if (!selectedChatAssistant?.id) {
      alert("Assistant not selected");
      return;
    }

    fetchStreamingAPI({
      url: ApiEndpoints.shoppingAssistant,
      payload: {
        in_mes: msg,
        ch_id: chatSession?.chatId,
        user_id: userInfo?.user_id,
        a_id: selectedChatAssistant?.id,
      },
      onMessage: (msg) => {
        const chunkJSONs = msg;

        if (
          chunkJSONs == null ||
          (chunkJSONs instanceof Array && chunkJSONs?.length === 0)
        ) {
          return;
        }

        if (chunkJSONs) {
          chunkJSONs?.map?.((chunkJSON: any) => {
            const msgGrpId = chunkJSON?.msg_grp_id;
            const chunkType = chunkJSON?.type;
            const chunkContent = chunkJSON?.content;

            if (!!chunkContent && chunkType === MESSAGE_TYPES.CHAT_ID) {
              handleCreateChatSession(chunkContent);
              setChatSession((val) => {
                const copyVal: ChatSession = {
                  chatId: chunkContent,
                  assistant: selectedChatAssistant,
                  messages: val?.messages || [],
                };

                return copyVal;
              });
            }

            if (
              !!chunkContent &&
              Object.values(MESSAGE_TYPES)?.includes?.(chunkType)
            ) {
              setChatSession((val) => {
                if (!val) {
                  return val;
                }
                const copyVal = { ...val };
                const copyMessages = [...val.messages];

                let msgGrpIndex = copyMessages?.findIndex(
                  (item) => item?.msg_grp_id === msgGrpId,
                );
                const msgGrp: ChatMessageGroup =
                  msgGrpIndex !== -1
                    ? copyMessages[msgGrpIndex]
                    : {
                        msg_grp_id: msgGrpId,
                        messages: [],
                        role: "Assistant",
                      };

                const chunkMessageId = chunkJSON?.id;
                let index = msgGrp?.messages?.findIndex?.(
                  (item) => item.id === chunkMessageId,
                );

                if (index === -1) {
                  index = msgGrp?.messages?.length;
                  msgGrp.messages.push(
                    getStructuredMessage({
                      type: chunkType,
                      role: "Assistant",
                      message: "",
                      id: chunkMessageId,
                    }),
                  );
                }

                msgGrp.messages[index].message = chunkContent as
                  | string
                  | Array<string>;

                setLoadingText("");
                if (chunkType === MESSAGE_TYPES.SEARCH_ACK_MSG) {
                  setLoadingText(chunkContent);
                }

                if (chunkType === MESSAGE_TYPES.PRODUCT_RESULTS) {
                  setProductResults(chunkContent?.products ?? []);
                }

                if (msgGrpIndex === -1) {
                  copyMessages.push(msgGrp);
                } else {
                  copyMessages[msgGrpIndex] = msgGrp;
                }

                copyVal["messages"] = copyMessages;
                return copyVal;
              });
            }
          });
        }
      },
      onComplete: () => {
        setLoading(false);
        setLoadingText("");
      },
    });
  }

  async function handleSendMessageButton(message: string) {
    if (!message || loading) {
      return;
    }

    const userMessage = getStructuredMessage({
      type: "user_message" as MESSAGE_TYPES,
      message: message,
      role: "User",
    });

    setChatSession((val) => {
      const copyVal: ChatSession = {
        chatId: val?.chatId || "",
        assistant: val?.assistant || selectedChatAssistant,
        messages: deepCopy(val?.messages || []),
      };

      if (copyVal?.messages?.length) {
        const index = copyVal?.messages?.length - 1;
        copyVal.messages[index].messages = copyVal.messages[
          index
        ].messages.filter((item) => item.type !== "cta");
      }

      copyVal.messages.push({
        msg_grp_id: generateUUID(),
        messages: [userMessage],
        role: "User",
      });

      return copyVal;
    });

    setMessage("");
    sendMessage(message);
  }

  async function handleCTAClick(value: string) {
    if (value) {
      handleSendMessageButton(value);
    }
  }
  async function handleShowProducts(products: ProductInfo[]) {
    if (products instanceof Array) {
      setProductResults(products);
    }
  }

  return (
    <div
      style={{
        background: `url(${projectImages.chatBg})`,
        backgroundSize: "cover",
      }}
      className={`flex-1 flex flex-col overflow-hidden gap-3`}
    >
      <div className={`flex-1 flex flex-col overflow-hidden`}>
        {!chatSession ? (
          <ShoppingAssistantNewChatSession
            handleCTAClick={handleCTAClick}
            selectedChatAssistant={selectedChatAssistant}
          />
        ) : (
          <ShoppingAssistantChatSession
            handleCTAClick={handleCTAClick}
            loading={loading}
            loadingText={loadingText}
            chatSession={chatSession}
            handleShowProducts={handleShowProducts}
          />
        )}
      </div>

      <div className={`px-3 mb-2`}>
        <ChatTextArea
          inputValue={message}
          placeholderText={`Ask anything...`}
          handleInputValueChange={setMessage}
          isSendActive={!!message && !loading}
          handleSend={handleSendMessageButton}
        />
      </div>

      <div
        className={`w-full absolute h-full z-20 ${
          !!productResults?.length ? "bg-black/15" : "pointer-events-none"
        }`}
      >
        <div
          className={`w-full rounded-t-2xl h-[86%] bg-white relative ${
            !productResults?.length ? "top-[100%]" : "top-[4%]"
          } transition-[top] duration-300 overflow-hidden flex flex-col`}
        >
          <ChatResults
            results={productResults}
            handleCloseButton={() => {
              handleShowProducts([]);
            }}
            showCloseButton={true}
          />
        </div>
      </div>
    </div>
  );
}

export default ShoppingAssistantChatBoard;
