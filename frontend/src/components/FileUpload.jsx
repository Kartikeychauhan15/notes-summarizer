import React, { useState, useCallback } from 'react';

const FileUpload = ({ onFileContent }) => {
  const [fileName, setFileName] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  const readFile = (file) => {
    if (file && file.type.startsWith('text')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target.result;
        setFileName(file.name);
        onFileContent(content); // 🔥 Send content back to parent
      };
      reader.readAsText(file);
    } else {
      alert('Please upload a valid text file.');
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    readFile(file);
  };

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    readFile(file);
  }, []);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  return (
    <div className="flex flex-col items-start justify-center mt-10 ml-7">
      <label
        htmlFor="file-upload"
        className={`w-full max-w-sm p-6 border-2 border-dashed rounded-lg text-center cursor-pointer transition-all
          ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-blue-400'}`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        <input
          id="file-upload"
          type="file"
          accept=".txt,.md,.csv"
          onChange={handleFileChange}
          className="hidden"
        />
        <p className="text-gray-400">
          {fileName
            ? `📄 ${fileName}`
            : isDragging
            ? '📂 Drop the file here'
            : 'Upload your Transcript (.txt)'}
        </p>
      </label>
    </div>
  );
};

export default FileUpload;
