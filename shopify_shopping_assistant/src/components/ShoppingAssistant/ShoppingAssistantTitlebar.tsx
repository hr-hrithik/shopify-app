import React from "react";
import CustomImage from "../common/CustomImage";
import { ChatAssistantResponse } from "@/models/ChatModels";
import CloseSVG from "../SVGComponents/CloseSVG";

type Props = {
  assistantInfo: ChatAssistantResponse;
  onClose: () => void;
};

function ShoppingAssistantTitlebar({ assistantInfo, onClose }: Props) {
  function handleCloseClick(
    event: React.MouseEvent<HTMLDivElement, MouseEvent>,
  ) {
    event.stopPropagation();
    onClose && onClose();
  }

  return (
    <div className={`px-4 py-3 bg-black relative`}>
      <div className={`flex gap-4 relative`}>
        <div
          className={`w-10 h-10 flex justify-center items-center relative rounded-full ring-[2px] ring-offset-2 shrink-0`}
        >
          <CustomImage
            src={assistantInfo?.profile_image}
            alt="image"
            // fill
            className={`object-cover rounded-full`}
          />
        </div>

        <div>
          <div>
            <p className={`text-[16px] font-bold text-white`}>
              {assistantInfo?.name}{" "}
            </p>
            <p
              className={`text-[12px] font-medium text-gray-100 leading-tight line-clamp-1`}
            >
              {assistantInfo?.intro}
            </p>
          </div>
        </div>

        <div className={`h-full relative flex justify-center items-center`}>
          <div
            onClick={handleCloseClick}
            className={`w-6 h-6 flex justify-center items-center relative shrink-0`}
          >
            <CloseSVG className={`stroke-white stroke-2`} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ShoppingAssistantTitlebar;
