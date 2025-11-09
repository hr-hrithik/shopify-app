import { ChatMessagesModel } from '@/models/ChatModels';
import { ProductInfo } from '@/models/ProductInfoModels';
import React from 'react';
import ResultsCollage from './ResultsCollage';
import Markdown from 'react-markdown';

type Props = {
  message: ChatMessagesModel;
  handleShowProducts: (products: ProductInfo[]) => void;
};

function ChatResultsMessage({ message, handleShowProducts }: Props) {
  return (message?.message as any)?.products?.length ? (
    <div
      onClick={() => {
        handleShowProducts((message?.message as any)?.products ?? []);
      }}
      className={`w-[256px] mx-[4px] h-fit bg-white relative border-[1px] border-borderGray/50 hover:border-borderGray/90 rounded-lg hover:scale-[1.02] transition-all overflow-hidden cursor-pointer group hover:shadow-lg duration-300`}>
      <div className={`h-fit w-full relative`}>
        <ResultsCollage
          results={(message?.message as any)?.products as ProductInfo[]}
        />
      </div>

      <div className={`px-[12px] pb-4`}>
        <div>
          <p className={`text-[12px] text-textGray font-medium`}>
            {(message?.message as any)?.query}{' '}
          </p>
        </div>
      </div>
    </div>
  ) : (
    <div
      className={`w-fit max-w-[296px] md:max-w-[342px] px-[16px] py-[16px] mx-[4px] bg-assistantMessageBackground rounded-lg border border-borderGray/50 hover:border-borderGray/90 transition-colors`}>
      <div className={`text-[13px] leading-5 text-textGray font-normal`}>
        <Markdown>{`**No results found.**`}</Markdown>
      </div>
    </div>
  );
}

export default ChatResultsMessage;
