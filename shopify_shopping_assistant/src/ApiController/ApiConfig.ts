console.log("process.env", process.env);
export const BACKEND_BASE_URL =
  process.env.NEXT_PUBLIC_SEARCH_BACKEND_BASE_URL || `http://localhost:8000`;
export const CHAT_BACKEND_BASE_URL =
  process.env.NEXT_PUBLIC_CHAT_BACKEND_BASE_URL || `http://localhost:8000`;

export const ApiEndpoints = {
  queryProducts: `${BACKEND_BASE_URL}/api/v1/products/query`,
  createChatSession: `${CHAT_BACKEND_BASE_URL}/v1/chat/chat-session`,
  getChatSession: `${CHAT_BACKEND_BASE_URL}/v1/chat/chat-session`,
  getUserChatSessions: `${CHAT_BACKEND_BASE_URL}/v1/chat/chat-sessions`,
  shoppingAssistant: `${CHAT_BACKEND_BASE_URL}/v1/chat/shopping-assistant`,
  getUserInfo: `${CHAT_BACKEND_BASE_URL}/v1/user/info`,
  updateUserInfo: `${CHAT_BACKEND_BASE_URL}/v1/user/update`,
  getChatAssistants: `${CHAT_BACKEND_BASE_URL}/v1/chat/assistants`,
  getAdminChatAssistants: `${CHAT_BACKEND_BASE_URL}/v1/chat/admin/assistants`,
  uploadFile: `${CHAT_BACKEND_BASE_URL}/v1/common/file/upload`,
  createAssistant: `${CHAT_BACKEND_BASE_URL}/v1/chat/assistant/create`,
  modifyAssistant: `${CHAT_BACKEND_BASE_URL}/v1/chat/assistant/modify`,
  getAdminChatAssistant: `${CHAT_BACKEND_BASE_URL}/v1/chat/admin/assistant`,
  deleteAdminChatAssistant: `${CHAT_BACKEND_BASE_URL}/v1/chat/admin/assistant/delete`,
};
