import React from "react";

const CustomInput = ({ value, onChange }) => {
  return (
    <div className="flex flex-col items-start justify-center mt-10 ml-7">
      <label className="mb-1 text-lg font-medium text-left">
        Also enter a custom prompt: (optional)*
      </label>
      <input
        type="text"
        placeholder='e.g., “Summarize in bullet points for executives.”'
        value={value}
        onChange={onChange}
        className="w-100 max-w-3xl h-15 p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
};

export default CustomInput;
