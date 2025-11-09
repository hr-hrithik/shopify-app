import React, { useEffect, useRef, useState } from "react";

type Props = {
  inputValue: string;
  placeholderText?: string;
  title?: string;
  maxLines?: number;
  handleInputValueChange: (value: string) => void;
};

function TextArea({
  inputValue,
  placeholderText,
  title,
  maxLines = 4,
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

  const handleAutoResize = () => {
    const textarea = textAreaRef.current;
    if (!textarea) return;
    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(
      textarea.scrollHeight,
      24 * maxLines,
    )}px`; // 4 lines max (line-height ~24px)
    textarea.style.overflowY =
      textarea.scrollHeight > textarea.clientHeight ? "auto" : "hidden";
  };

  useEffect(() => {
    handleAutoResize();
  }, [inputValue]);

  return (
    <div>
      {!!title && (
        <div>
          <p className={`text-[12px] ml-1`}>{title} </p>
        </div>
      )}
      <div
        className={`gap-3 items-start bg-white w-full rounded-lg px-3 py-1.5 transition-all duration-200 outline-1 outline-borderGray
      ${isActive ? "ring-2 ring-offset-1 ring-borderGray/75" : ""}
      shadow-lg backdrop-blur-md`}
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
          className={`w-full outline-none border-none mt-1 flex-1 h-full resize-none text-sm placeholder:text-sm placeholder:text-textLightgray focus:placeholder:text-textLightgray/50 transition-all
          placeholder:mt-2
          `}
        />
      </div>
    </div>
  );
}

export default TextArea;
