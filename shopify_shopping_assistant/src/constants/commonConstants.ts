export const LOCAL_STORAGE_CONSTANTS = {
  user_id: "user_id",
  selected_assistant: "assitant",
};

export const ROUTES = {
  chat: "chat",
  adminAssistants: "/admin/assistants",
  adminAssistantModify: "/admin/assistants/modify",
  adminTemplates: "/admin/templates",
};

export const API_LOADING_STATUS_ENUMS = {
  USER_INFO: "user_info",
};

export enum MESSAGE_TYPES {
  AI_MESSAGE = "ai_message",
  FOLLOW_UP = "follow_up",
  CTA = "cta",
  RESULTS = "results",
  CHAT_ID = "ch_id",
  PRODUCT_RESULTS = "product_results",
  USER_MESSAGE = "user_message",
  SEARCH_ACK_MSG = "search_ack_msg",
}

export const NEW_CHAT_ASSISTANT_ID_PREFIX = "new_assistant_";
export enum SHOPPING_ASSISTANT_BOTTOM_NAV_ITEMS {
  CHAT = "chat",
  VOICE = "voice",
  CHAT_HISTORY = "chat-history",
  NEW_CHAT_SESSION = "new-chat-session",
}
