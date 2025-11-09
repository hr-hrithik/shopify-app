import { LOCAL_STORAGE_CONSTANTS } from "../constants/commonConstants";
import { APIResponse } from "../models/ApiControllerModels";
import {
  AdminChatAssistantResponse,
  ChatAssistantResponse,
} from "../models/ChatModels";
import { toast } from "react-toastify";

export function handleAPIResponse({
  apiResponse,
  handleSuccess,
  handleError,
}: {
  apiResponse: APIResponse;
  handleSuccess?: () => void;
  handleError?: () => void;
}) {
  if (apiResponse?.status_code >= 200 && apiResponse?.status_code < 400) {
    handleSuccess && handleSuccess();
  } else {
    handleError && handleError();
  }
}

export function getCurrentFormattedDateTime() {
  return new Date()?.toLocaleString(undefined, {
    formatMatcher: "best fit",
  });
}

export function generateUUID(k: number = 8) {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let uuid = "";
  for (let i = 0; i < k; i++) {
    uuid += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return uuid;
}

export function jsonStringToJson(jsonString: string) {
  if (typeof jsonString !== "string") {
    console.error("Input must be a string");
    return null;
  }

  try {
    // First, try parsing as normal JSON
    return JSON.parse(jsonString);
  } catch (_) {
    // Fallback: handle Python-style
    try {
      let fixed = jsonString.trim();

      // Replace only keys/values quotes safely
      fixed = fixed
        .replace(/'/g, '"') // single quotes to double
        .replace(/\bNone\b/g, "null") // Python None
        .replace(/\bTrue\b/g, "true") // Python True
        .replace(/\bFalse\b/g, "false"); // Python False

      return JSON.parse(fixed);
    } catch (err) {
      return null;
    }
  }
}

export function parseJsonObjects(inputStr: string) {
  if (typeof inputStr !== "string") throw new Error("Input must be a string");

  const results = [];
  let buffer = "";
  let depth = 0;

  for (let char of inputStr) {
    if (char === "{") depth++;
    if (char === "}") depth--;

    buffer += char;

    if (depth === 0 && buffer.trim() !== "") {
      try {
        results.push(JSON.parse(buffer));
      } catch (err: any) {
        console.error("error: error in parsing to json");
        return null;
      }
      buffer = "";
    }
  }

  return results;
}

export function getLocalStorageValue(key: string) {
  let response = null;
  const value = localStorage.getItem(key);
  if (typeof value === "string") {
    response = value;
  }

  return response;
}

export function setLocalStorageValue(key: string, value: string) {
  let response = true;
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    console.error(error);
    response = false;
  }
  return response;
}

export async function fetchStreamingAPI<T>({
  url,
  payload,
  onMessage,
  onError,
  onComplete,
}: {
  url: string;
  payload: any;
  onMessage: (msg: Array<Object>) => void;
  onError?: (err: any) => void;
  onComplete?: () => void;
}) {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.body) {
      throw new Error("ReadableStream not supported");
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let cumulativeMessages = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value, { stream: true });
      cumulativeMessages += chunk;

      // Split into SSE messages
      const messages = cumulativeMessages.split("\n\n").filter(Boolean);

      for (const msgEvent of messages) {
        let isCorrectJSON = false;
        for (const msg of msgEvent.split("\n")) {
          const dataPrefix = "data: ";
          if (msg.startsWith(dataPrefix)) {
            const dataJSONString = msg.substring(dataPrefix?.length);
            const dataJSON = parseJsonObjects(dataJSONString);

            if (
              !(
                dataJSON == null ||
                (dataJSON instanceof Array && dataJSON?.length === 0)
              )
            ) {
              isCorrectJSON = true;
              onMessage(dataJSON);
            }
          }
        }

        if (isCorrectJSON) {
          cumulativeMessages = cumulativeMessages?.replace(msgEvent, "");
        }
      }
    }

    onComplete && onComplete();
  } catch (err) {
    if (onError) onError(err);
    else console.error("Streaming API Error:", err);

    onComplete && onComplete();
  }
}

export function getUserId() {
  let user_id = getLocalStorageValue(LOCAL_STORAGE_CONSTANTS.user_id);
  if (!user_id) {
    setLocalStorageValue(LOCAL_STORAGE_CONSTANTS.user_id, generateUUID());
    user_id = getLocalStorageValue(LOCAL_STORAGE_CONSTANTS.user_id);
  }

  return user_id || generateUUID();
}

export function getSelectedAssistant() {
  let selected_assistant = null;
  let selected_assistant_string = getLocalStorageValue(
    LOCAL_STORAGE_CONSTANTS.selected_assistant,
  );
  if (selected_assistant_string) {
    try {
      selected_assistant = JSON.parse(selected_assistant_string);
    } catch (error) {
      console.error("Failed to parse selected assistant");
    }
  }

  return selected_assistant;
}

export function setSelectedAssistantLocalStorage(
  selected_assistant: ChatAssistantResponse,
) {
  setLocalStorageValue(
    LOCAL_STORAGE_CONSTANTS.selected_assistant,
    JSON.stringify(selected_assistant),
  );
}

export function deepCopy(obj: object) {
  return JSON.parse(JSON.stringify(obj));
}

export function debounceFunction({
  timeout,
  handlerFunction,
  delay,
}: {
  timeout: any;
  handlerFunction: () => void;
  delay: number;
}) {
  clearTimeout(timeout.current);
  timeout.current = setTimeout(() => {
    handlerFunction();
  }, delay);
}

export function validateAssistantData(
  assistantData: AdminChatAssistantResponse,
) {
  let isValid = true;
  let toastMessage = "";

  if (!(typeof assistantData?.name === "string" && assistantData?.name)) {
    toastMessage = "Invalid name";
    isValid = false;
  }
  if (
    !(typeof assistantData?.greeting === "string" && assistantData?.greeting)
  ) {
    toastMessage = "Invalid greeting";
    isValid = false;
  }
  if (!(typeof assistantData?.intro === "string" && assistantData?.intro)) {
    toastMessage = "Invalid intro";
    isValid = false;
  }
  if (
    !(
      typeof assistantData?.profile_image === "string" &&
      assistantData?.profile_image
    )
  ) {
    toastMessage = "Invalid profile image";
    isValid = false;
  }
  if (!(typeof assistantData?.role === "string" && assistantData?.role)) {
    toastMessage = "Invalid role";
    isValid = false;
  }

  if (
    !(assistantData?.prompt instanceof Array && assistantData?.prompt?.length)
  ) {
    toastMessage = "Invalid prompt";
    isValid = false;
  } else {
    assistantData?.prompt?.map?.((itemTag) => {
      if (!(typeof itemTag?.tag === "string" && itemTag?.tag)) {
        toastMessage = "Invalid prompt tag present";
        isValid = false;
      }
      if (!(typeof itemTag?.text === "string" && itemTag?.text)) {
        toastMessage = "Invalid prompt text present";
        isValid = false;
      }
    });
  }

  if (toastMessage) {
    toast.error(toastMessage, { toastId: toastMessage });
  }
  return isValid;
}
