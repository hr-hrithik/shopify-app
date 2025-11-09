import { ChatAssistantResponse, ChatMessageGroup } from "./ChatModels";

export interface ChatSession {
  chatId: string;
  messages: ChatMessageGroup[];
  assistant?: ChatAssistantResponse;
}
