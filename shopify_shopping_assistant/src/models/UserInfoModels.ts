export interface UserInfoModel {
  user_id: string;
  name?: string;
  gender: string;
}

export interface ChatTemplate {
  text: string;
  color: string;
  image: string;
}

export interface UserInfoPersonalisationModel {
  greeting: string;
  chat_templates: ChatTemplate[];
}
