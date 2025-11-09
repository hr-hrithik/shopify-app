import React from 'react';
import ChatSvg from '@/components/SVGComponents/ChatSvg';
import MessageChatSVG from '@/components/SVGComponents/MessageChatSVG';
import { SHOPPING_ASSISTANT_BOTTOM_NAV_ITEMS } from '@/constants/commonConstants';
import PlusSquareSVG from '@/components/SVGComponents/PlusSquareSVG';
import { useShoppingContextProvider } from '@/components/ShoppingAssistant/ShoppingAssistant';

type Props = {
  selectedNavItem: string;
  setSelectedNavItem: React.Dispatch<React.SetStateAction<string>>;
};

function ShoppingAssistantBottomNavigation({
  selectedNavItem,
  setSelectedNavItem,
}: Props) {
  const { setChatSession } = useShoppingContextProvider();

  const bottomNavigationOptions = [
    {
      key: SHOPPING_ASSISTANT_BOTTOM_NAV_ITEMS.CHAT,
      label: 'Active Chat',
      icon: <MessageChatSVG className={`stroke-purple-200 stroke-[1.5]`} />,
      onClick: () => {
        handleNavItemClick(SHOPPING_ASSISTANT_BOTTOM_NAV_ITEMS.CHAT);
      },
    },
    {
      key: SHOPPING_ASSISTANT_BOTTOM_NAV_ITEMS.NEW_CHAT_SESSION,
      label: 'New Chat',
      icon: <PlusSquareSVG className={`stroke-[1.6] stroke-black`} />,
      onClick: () => {
        setChatSession(null);
        handleNavItemClick(SHOPPING_ASSISTANT_BOTTOM_NAV_ITEMS.CHAT);
      },
    },
    {
      key: SHOPPING_ASSISTANT_BOTTOM_NAV_ITEMS.CHAT_HISTORY,
      label: 'Chat History',
      icon: (
        <ChatSvg className={`stroke-black fill-transparent stroke-[1.5]`} />
      ),
      onClick: () => {
        handleNavItemClick(SHOPPING_ASSISTANT_BOTTOM_NAV_ITEMS.CHAT_HISTORY);
      },
    },
  ];

  function handleNavItemClick(navItemKey: string) {
    setSelectedNavItem(navItemKey);
  }

  return (
    <div className={`flex border-t border-t-borderGray`}>
      {bottomNavigationOptions?.map?.((navItem, index) => {
        return (
          <div
            onClick={() => {
              navItem?.onClick?.();
            }}
            key={`nav-item-${index}`}
            className={`px-4 py-3 flex flex-col justify-center items-center flex-1 hover:bg-gray-100/50 cursor-pointer relative`}>
            <hr
              className={`h-0.5 bg-black ${
                selectedNavItem === navItem?.key ? 'w-full' : 'w-0'
              } absolute top-[-1px] transition-[width] duration-200`}
            />

            <div
              className={`w-6 h-6 flex justify-center items-center relative group/icon`}>
              {navItem?.icon}
            </div>
            <div>
              <p className={`text-[12px] font-medium text-black`}>
                {navItem?.label}{' '}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default ShoppingAssistantBottomNavigation;
