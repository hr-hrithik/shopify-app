import React from 'react';

type Props = {
  id: string;
  isEnabled: boolean;
  handleChange: (value: boolean) => void;
  text?: string;
};

function ToggleButton({ id, text, isEnabled, handleChange }: Props) {
  return (
    <div className={`flex gap-[4px] items-center`}>
      <input
        checked={isEnabled}
        type={`checkbox`}
        id={id}
        onChange={event => {
          handleChange && handleChange(event?.target?.checked);
        }}
        className={`hidden peer`}
      />
      <label
        htmlFor={id}
        className={`w-[48px] relative h-[24px] rounded-full cursor-pointer border border-gray-400 peer-checked:border-black flex items-center after:absolute after:left-[1px] after:rounded-full after:w-[20px] after:h-[20px] after:bg-gray-400 peer-checked:after:bg-black peer-checked:after:left-[25px] after:transition-all after:duration-300 transition-all duration-300`}
      />

      {!!text && (
        <div
          className={`flex items-center text-[12px] font-bold text-textLightgray peer-checked:text-textGray`}>
          <p>Enabled</p>
        </div>
      )}
    </div>
  );
}

export default ToggleButton;
