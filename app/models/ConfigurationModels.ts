export interface AssistantConfigItem {
  label: string;
  value: string;
  itemType: "text-area" | "input-text" | "value";
}

export interface AssistantConfigurationModel {
  shop_id: AssistantConfigItem;
  name: AssistantConfigItem;
  description: AssistantConfigItem;
}

export interface AssitantInfoModel {
  shop_id: string;
  name: string;
  description: string;
}
