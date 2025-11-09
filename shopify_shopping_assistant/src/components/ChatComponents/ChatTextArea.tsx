import React, { useEffect, useRef, useState } from "react";
import MicSVG from "../SVGComponents/MicSVG";
import CameraSVG from "../SVGComponents/CameraSVG";
import SendSVG from "../SVGComponents/SendSVG";
import { toast } from "react-toastify";
import { TOAST_MESSAGES } from "@/constants/UIConstants";

type Props = {
  inputValue: string;
  placeholderText?: string;
  isSendActive: boolean;

  handleSend: (value: string) => void;
  handleInputValueChange: (value: string) => void;
};

function ChatTextArea({
  inputValue,
  placeholderText,
  isSendActive = false,

  handleSend,
  handleInputValueChange,
}: Props) {
  const textAreaRef = useRef<HTMLTextAreaElement>(null);
  const [isActive, setIsActive] = useState<boolean>(false);

  function handleFocus() {
    setIsActive(true);
  }
  function handleBlur() {
    setIsActive(false);
  }

  function handleSendController() {
    handleSend(inputValue);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault(); // Prevent newline insertion
      handleSendController();
    }
  }

  const handleAutoResize = () => {
    const textarea = textAreaRef.current;
    if (!textarea) return;
    textarea.style.height = "auto";
    if (textarea.value) {
      textarea.style.height = `${Math.min(textarea.scrollHeight, 24 * 4)}px`; // 4 lines max (line-height ~24px)
      textarea.style.overflowY =
        textarea.scrollHeight > textarea.clientHeight ? "auto" : "hidden";
    }
  };

  useEffect(() => {
    handleAutoResize();
  }, [inputValue]);

  return (
    <div
      className={`flex gap-[12px] items-start bg-white w-full rounded-lg px-[12px] py-[6px] transition-all duration-200 outline outline-solid outline-gray-200
      ${isActive ? "ring-2 ring-offset-1 ring-borderGray/75" : ""}
      shadow-lg backdrop-blur-md bg-borderGray`}
    >
      <textarea
        ref={textAreaRef}
        onFocus={handleFocus}
        onBlur={handleBlur}
        value={inputValue}
        placeholder={placeholderText}
        rows={1}
        onChange={(event) => {
          handleInputValueChange(event?.target?.value);
        }}
        onKeyDown={handleKeyDown}
        className={`outline-none border-none mt-[4px] flex-1 h-full resize-none text-[16px] placeholder:text-[16px] placeholder:text-textLightgray focus:placeholder:text-textLightgray/50 transition-all
          placeholder:mt-[8px]
          `}
      />

      <div className={`flex items-center gap-[8px]`}>
        <div
          onClick={() => {
            toast.success(TOAST_MESSAGES.comingSoon, {
              toastId: `${TOAST_MESSAGES.comingSoon}-mic`,
            });
          }}
          className={`w-[32px] h-[32px] shrink-0 flex justify-center items-center relative`}
        >
          <MicSVG
            className={`stroke-2 stroke-gray-400 w-[18px] h-[18px] relative`}
          />
        </div>

        <div
          onClick={() => {
            toast.success(TOAST_MESSAGES.comingSoon, {
              toastId: `${TOAST_MESSAGES.comingSoon}-camera`,
            });
          }}
          className={`w-[32px] h-[32px] shrink-0 flex justify-center items-center relative`}
        >
          <CameraSVG
            className={`stroke-2 stroke-gray-400 w-[18px] h-[18px] relative`}
          />
        </div>

        <div
          onClick={handleSendController}
          className={`${
            isSendActive
              ? "bg-black hover:bg-black/80 active:bg-black"
              : "pointer-events-none bg-gray-300"
          } h-[32px] w-[32px] rounded-full flex justify-center items-center cursor-pointer`}
        >
          <div
            className={`w-[20px] h-[20px] -ml-[3px] flex justify-center items-center`}
          >
            <SendSVG className={`fill-white`} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChatTextArea;
