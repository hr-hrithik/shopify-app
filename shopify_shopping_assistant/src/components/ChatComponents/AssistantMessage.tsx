import { ChatMessagesModel } from '@/models/ChatModels';
import React from 'react';
import Markdown from 'react-markdown';

type Props = { message: ChatMessagesModel };

function AssistantMessage({ message }: Props) {
  return (
    <div
      className={`w-fit max-w-[296px] md:max-w-[342px] px-[16px] py-[16px] mx-[4px] bg-assistantMessageBackground rounded-lg border border-borderGray/50 hover:border-borderGray/90 transition-colors`}>
      <div className={`text-[13px] leading-5 text-textGray font-normal`}>
        {typeof message?.message === 'string' && (
          <Markdown>{message?.message}</Markdown>
        )}
      </div>
    </div>
  );
}

export default AssistantMessage;
