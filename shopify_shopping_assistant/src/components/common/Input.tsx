import React, { ReactNode, useEffect, useRef, useState } from "react";
import SearchSVG from "../SVGComponents/SearchSVG";

type Props = {
  inputValue: string;
  prefixElement?: ReactNode;
  placeholderText?: string;
  className?: string;
  title?: string;
  info?: string;

  handleKeyboardClick?: (key: string) => void;
  handleInputValueChange: (value: string) => void;
};

function Input({
  inputValue,
  prefixElement,
  placeholderText = "Search your fashion with AI...",
  className,
  title,
  info,

  handleKeyboardClick,
  handleInputValueChange,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  const [isActive, setIsActive] = useState<boolean>(false);

  function handleFocus() {
    setIsActive(true);
  }
  function handleBlur() {
    setIsActive(false);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    handleKeyboardClick && handleKeyboardClick(event?.code);
  }

  function handleOnChange(event: React.ChangeEvent<HTMLInputElement>) {
    handleInputValueChange(event?.target?.value || "");
  }

  useEffect(() => {
    if (inputRef.current instanceof HTMLInputElement) {
      inputRef.current.addEventListener("focus", handleFocus);
      inputRef.current.addEventListener("blur", handleBlur);
    }

    return () => {
      inputRef.current?.removeEventListener?.("focus", handleFocus);
      inputRef.current?.removeEventListener?.("blur", handleBlur);
    };
  }, []);

  return (
    <div>
      {!!title && (
        <div>
          <p
            className={`text-[12px] ml-1 text-textGray font-medium leading-tight`}
          >
            {title}{" "}
          </p>
        </div>
      )}
      <div
        className={`flex px-4 py-2 rounded-md transition-all ${
          isActive
            ? "border border-black border-l-2"
            : "border border-borderGray"
        } ${className || ""} gap-2 items-center`}
      >
        <div className={`flex items-center justify-center shrink-0`}>
          {prefixElement && prefixElement}
        </div>

        <input
          ref={inputRef}
          value={inputValue}
          onChange={handleOnChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholderText || ""}
          className={`w-full h-full outline-none! border-none! shadow-none! font-medium text-[15px] placeholder:text-textLightgray`}
        />
      </div>
      {!!info && (
        <div>
          <p className={`text-[12px] ml-1 text-textLightgray`}>{info} </p>
        </div>
      )}
    </div>
  );
}

export default Input;
