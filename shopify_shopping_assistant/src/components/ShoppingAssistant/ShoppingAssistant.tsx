import React, { createContext, useContext, useEffect, useState } from "react";
import CustomImage from "../common/CustomImage";
import ShoppingAssistantTitlebar from "./ShoppingAssistantTitlebar";
import ShoppingAssistantBottomNavigation from "./ShoppingAssistantBottomNavigation";
import ShoppingAssistantChatBoard from "./ShoppingAssistantChatBoard";
import {
  API_LOADING_STATUS_ENUMS,
  SHOPPING_ASSISTANT_BOTTOM_NAV_ITEMS,
} from "@/constants/commonConstants";
import { ChatSession } from "@/models/ShoppingAssistantModels";
import { ChatAssistantResponse, ChatSessionInfo } from "@/models/ChatModels";
import {
  UserInfoModel,
  UserInfoPersonalisationModel,
} from "@/models/UserInfoModels";
import { getUserId, handleAPIResponse } from "@/utils/helpers";
import { ApiController } from "@/ApiController/ApiController";
import ShoppingAssistantChatHistory from "./ShoppingAssistantChatHistory";
import ShoppingAssistantVoiceChat from "./ShoppingAssistantVoiceChat";

interface ShoppingAssistantContextModel {
  userInfo: UserInfoModel | undefined;
  userPersonalisationInfo: UserInfoPersonalisationModel | undefined;
  chatAssistants: ChatAssistantResponse[];
  userChatSessions: ChatSessionInfo[];
  apiStatus: {
    [key: string]: boolean;
  };
  selectedNavItem: string;
  chatSession: ChatSession | null;
  selectedChatAssistant: ChatAssistantResponse | undefined;

  setUserChatSessions: React.Dispatch<React.SetStateAction<ChatSessionInfo[]>>;
  setSelectedNavItem: React.Dispatch<React.SetStateAction<string>>;
  setChatSession: React.Dispatch<React.SetStateAction<ChatSession | null>>;
  getAssistantInfo(assistantId: string): ChatAssistantResponse | undefined;
}

const ShoppingAssistantContext = createContext<
  ShoppingAssistantContextModel | undefined
>(undefined);

declare global {
  interface Window {
    SHOPIFY_ASSISTANT_DATA: ShopifyAssistantData;
  }
}

export interface ShopifyAssistantData {
  shop: {
    name: string;
    domain: string;
    currency: string;
    moneyFormat: string;
  };
  cart: {
    itemCount: number;
    totalPrice: number;
    items: ShopifyCartItem[];
  };
  customer: ShopifyCustomer | null;
  page: {
    type: string;
    template: string;
  };
  product?: ShopifyProduct;
  routes: {
    root: string;
    cart: string;
    cartAdd: string;
    search: string;
    account: string;
  };
  pageSize: {
    innerWidth: number;
    outerWidth: number;
    innerHeight: number;
    outerHeight: number;
  };
}

/** Cart item type (from Shopify Liquid `cart.items`) */
export interface ShopifyCartItem {
  id: number;
  title: string;
  quantity: number;
  price: number;
  final_price?: number;
  variant_id?: number;
  product_id?: number;
  sku?: string;
  url?: string;
  image?: string;
  [key: string]: any; // Shopify's cart items can contain dynamic fields
}

/** Customer type */
export interface ShopifyCustomer {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  ordersCount: number;
}

/** Product type */
export interface ShopifyProduct {
  id: number;
  title: string;
  handle: string;
  price: number;
  available: boolean;
  variants: ShopifyVariant[];
}

/** Product variant type */
export interface ShopifyVariant {
  id: number;
  title: string;
  price: number;
  available: boolean;
  sku?: string;
  [key: string]: any;
}

export default function ShoppingAssistant() {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const [userId, setUserId] = useState<string>();
  const [userInfoExists, setUserInfoExists] = useState<boolean>(true);
  const [userInfo, setUserInfo] = useState<UserInfoModel>();
  const [userPersonalisationInfo, setUserPersonalisationInfo] =
    useState<UserInfoPersonalisationModel>();
  const [apiStatus, setApiStatus] = useState<{ [key: string]: boolean }>({});

  const [chatAssistants, setChatAssistants] = useState<ChatAssistantResponse[]>(
    [],
  );
  const [selectedChatAssistant, setSelectedChatAssistant] =
    useState<ChatAssistantResponse>();
  const [selectedNavItem, setSelectedNavItem] = useState<string>(
    SHOPPING_ASSISTANT_BOTTOM_NAV_ITEMS.CHAT,
  );

  const [chatSession, setChatSession] = useState<ChatSession | null>(null);
  const [userChatSessions, setUserChatSessions] = useState<ChatSessionInfo[]>(
    [],
  );

  async function getUserInfo(userId: string) {
    setApiStatus((val) => ({
      ...val,
      [API_LOADING_STATUS_ENUMS.USER_INFO]: true,
    }));
    const apiResponse = await ApiController.getUserInfo(userId);
    handleAPIResponse({
      apiResponse: apiResponse,
      handleSuccess: () => {
        const user_info = (apiResponse?.data as any)?.user_info;
        const user_info_personalisation = (apiResponse?.data as any)
          ?.user_info_personalisation;

        if (user_info instanceof Object) {
          setUserInfo(user_info);
          setUserInfoExists(true);
        }
        if (user_info_personalisation instanceof Object) {
          setUserPersonalisationInfo(user_info_personalisation);
        }
      },
      handleError: () => {
        if (apiResponse?.status_code == 404) {
          setUserInfoExists(false);
        }
      },
    });

    setApiStatus((val) => ({
      ...val,
      [API_LOADING_STATUS_ENUMS.USER_INFO]: false,
    }));
  }

  async function getChatAssistants() {
    const apiResponse = await ApiController.getChatAssistants();
    handleAPIResponse({
      apiResponse: apiResponse,
      handleSuccess: () => {
        const chat_assistants = (apiResponse?.data as any)?.chat_assistants;
        if (chat_assistants instanceof Array) {
          setChatAssistants(chat_assistants);
        }
      },
    });
  }

  function getAssistantInfo(assistantId: string) {
    let assistantInfo = chatAssistants?.find?.(
      (item) => item?.id === assistantId,
    );
    return assistantInfo;
  }

  function handleOpen() {
    setIsOpen(true);
  }

  function handleClose() {
    setIsOpen(false);
  }

  useEffect(() => {
    const user_id = (window as any)?.customer?.id || getUserId();
    if (user_id) {
      setUserId(user_id);
      setUserInfo({
        name: "",
        user_id: user_id,
        gender: "Men",
      });
      getUserInfo(user_id);
      getChatAssistants();
    }
  }, []);

  useEffect(() => {
    if (chatAssistants instanceof Array && chatAssistants?.length) {
      setSelectedChatAssistant(chatAssistants?.[0]);
    }
  }, [chatAssistants]);

  function getMainScreen(selectedNavItem: string) {
    switch (selectedNavItem) {
      case SHOPPING_ASSISTANT_BOTTOM_NAV_ITEMS.CHAT:
        return (
          <ShoppingAssistantChatBoard
            selectedChatAssistant={selectedChatAssistant}
            chatSession={chatSession}
            setChatSession={setChatSession}
          />
        );
      case SHOPPING_ASSISTANT_BOTTOM_NAV_ITEMS.VOICE:
        return <ShoppingAssistantVoiceChat />;

      case SHOPPING_ASSISTANT_BOTTOM_NAV_ITEMS.CHAT_HISTORY:
        return <ShoppingAssistantChatHistory />;

      case SHOPPING_ASSISTANT_BOTTOM_NAV_ITEMS.NEW_CHAT_SESSION:
        return (
          <ShoppingAssistantChatBoard
            selectedChatAssistant={selectedChatAssistant}
            chatSession={chatSession}
            setChatSession={setChatSession}
          />
        );
    }
  }

  return (
    <ShoppingAssistantContext.Provider
      value={{
        userInfo,
        userPersonalisationInfo,
        chatAssistants,
        apiStatus,
        userChatSessions,
        selectedNavItem,
        chatSession,
        selectedChatAssistant,

        setUserChatSessions,
        setSelectedNavItem,
        setChatSession,
        getAssistantInfo,
      }}
    >
      {!!chatAssistants?.length && (
        <div
          onClick={(event) => {
            event.stopPropagation();
            if (!isOpen) {
              handleOpen();
            }
          }}
          className={`${
            isOpen ? "w-full h-full" : "w-18 h-18"
          } rounded-full bg-amber-400 cursor-pointer hover:bg-amber-400/90 flex justify-center items-center relative`}
        >
          <div
            className={`w-16 h-16 flex justify-center items-center relative group/image overflow-hidden rounded-full`}
          >
            <CustomImage
              src={chatAssistants?.[0]?.profile_image}
              alt="icon"
              // fill="true"
              className={`rounded-full object-cover group-hover/image:scale-105 transition-all duration-200`}
            />
          </div>

          <div
            style={{
              maxWidth:
                (window?.SHOPIFY_ASSISTANT_DATA?.pageSize?.innerWidth || 416) -
                64,
            }}
            className={`absolute ${
              isOpen ? "w-104 h-144" : "w-0 h-0 invisible"
            } transition-all duration-300 z-2 bottom-0 right-0 bg-white rounded-2xl border border-borderGray shadow-lg overflow-hidden`}
          >
            {isOpen && (
              <div className={`flex flex-col overflow-hidden h-full`}>
                <ShoppingAssistantTitlebar
                  onClose={handleClose}
                  assistantInfo={chatAssistants[0]}
                />

                <div className={`flex-1 flex flex-col overflow-hidden`}>
                  {getMainScreen(selectedNavItem)}
                </div>

                <ShoppingAssistantBottomNavigation
                  selectedNavItem={selectedNavItem}
                  setSelectedNavItem={setSelectedNavItem}
                />
              </div>
            )}
          </div>
        </div>
      )}
    </ShoppingAssistantContext.Provider>
  );
}

export function useShoppingContextProvider(): ShoppingAssistantContextModel {
  const shoppingContext = useContext(ShoppingAssistantContext);
  if (!shoppingContext) {
    throw new Error(
      "useShoppingContextProvider must be used within ShoppingAssistant",
    );
  }
  return shoppingContext;
}
