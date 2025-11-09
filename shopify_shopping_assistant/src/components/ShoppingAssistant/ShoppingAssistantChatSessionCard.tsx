import { ChatSessionInfo } from "@/models/ChatModels";
import React from "react";
import Image from "next/image";
import { projectImages } from "@/assets/images/projectImages";
import CustomImage from "../common/CustomImage";

type Props = {
  sessionInfo: ChatSessionInfo;
};

function ShoppingAssistantChatSessionCard({ sessionInfo }: Props) {
  return (
    <div
      className={`flex gap-[8px] h-[76px] group hover:h-[108px] transition-all px-[8px] py-[8px] outline-[0.5px] border-borderGray rounded-lg cursor-pointer hover:border-black`}
    >
      <div
        className={`w-[32px] h-[32px] shrink-0 flex justify-center items-center relative`}
      >
        <CustomImage
          src={projectImages.chatImage}
          alt="image"
          // fill
          className={`rounded-sm relative`}
        />
      </div>
      <div className={``}>
        <p
          className={`line-clamp-2 text-[12px] leading-[1.2] font-semibold text-textGray`}
        >
          {sessionInfo?.title}
        </p>
        <p className={`text-[8px] mt-[4px] font-semibold text-textLightgray`}>
          {sessionInfo?.chat_time}{" "}
        </p>
      </div>
    </div>
  );
}

export default ShoppingAssistantChatSessionCard;
