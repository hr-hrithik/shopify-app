import { MESSAGE_TYPES } from '@/constants/commonConstants';

export interface ChatMessagesModel {
  type: MESSAGE_TYPES;
  message: string | Array<string> | Object;
  role: 'Assistant' | 'User';
  message_time: string;
  id: string;
}

export interface ChatMessageGroup {
  msg_grp_id: string;
  messages: ChatMessagesModel[];
  role: 'Assistant' | 'User';
}

export interface CreateChatSessionRequest {
  user_id: string;
  ch_id: string;
  assistant_id: string;
}

export interface ChatSessionInfo {
  ch_id: string;
  title: string;
  chat_time: string;
}

export interface ChatAssistantResponse {
  id: string;
  name: string;
  greeting: string;
  role: string;
  intro: string;
  profile_image: string;
  is_enabled: boolean;
  is_default: boolean;
}

export interface AssistantPromptSchema {
  tag: string;
  text: string;
  variables: string[];
}

export interface CreateChatAssistantRequest {
  name: string;
  greeting: string;
  role: string;
  intro: string;
  profile_image: string;
  prompt: AssistantPromptSchema[];
}

export interface ModifyChatAssistantRequest {
  name: string;
  greeting: string;
  role: string;
  intro: string;
  id: string;
  profile_image: string;
  prompt: AssistantPromptSchema[];
}

export interface AdminChatAssistantResponse {
  name: string;
  greeting: string;
  role: string;
  intro: string;
  id: string;
  profile_image: string;
  prompt: AssistantPromptSchema[];
  is_enabled: boolean;
  is_default: boolean;
}
