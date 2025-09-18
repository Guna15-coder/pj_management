import React from "react";

interface CustomSwitchProps {
  checked: boolean;
  onChange: () => void;
}

const CustomSwitch: React.FC<CustomSwitchProps> = ({ checked, onChange }) => {
  return (
    <button
      onClick={onChange}
      className={`relative w-12 h-6 rounded-full transition-colors duration-300 focus:outline-none 
        ${checked ? "bg-gray-300" : "bg-gray-400"}`}
      aria-pressed={checked}
    >
      <span
        className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-black shadow-md transform transition-transform duration-300
          ${checked ? "translate-x-6" : "translate-x-0"}`}
      ></span>
    </button>
  );
};

export default CustomSwitch;
