import React from "react";
import CustomImage from "../common/CustomImage";

type Props = {
  text: string;
  image: string;
  bgColor?: string;
  handleClick?: () => void;
};

function NewChatTemplateCards({
  text,
  image,
  bgColor = "bg-white",
  handleClick,
}: Props) {
  return (
    <div
      onClick={() => {
        handleClick && handleClick();
      }}
      style={{
        backgroundColor: bgColor,
      }}
      className={`hover:scale-[1.02] transition-all w-full border-[1px] border-borderGray rounded-lg hover:shadow-md cursor-pointer flex gap-[12px] p-4`}
    >
      <div
        className={`flex justify-center items-center relative w-16 h-16 shrink-0`}
      >
        <CustomImage
          src={image}
          alt="icon"
          className={`rounded-lg object-cover border border-solid border-borderGray/75`}
        />
      </div>
      <div>
        <p className={`text-[12px] font-medium text-textGray`}>{text}</p>
      </div>
    </div>
  );
}

export default NewChatTemplateCards;
