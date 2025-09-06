import React from "react";

const UploadButton = ({ text, onClick }) => {
  return (
    <div className="flex flex-col items-start justify-center mt-6 ml-7">
      <button
        className="z-10 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
        onClick={onClick}
      >
        {text}
      </button>
    </div>
  );
};

export default UploadButton;
