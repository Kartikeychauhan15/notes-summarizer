import React, { useState } from 'react';
import FileUpload from './FileUpload';
import Copy from './Copy'; // Your textarea component
import CustomInput from './CustomInput';
import UploadButton from './UploadButton';
import SummaryArea from './SummaryArea';

const SummaryPage = () => {
  const [inputText, setInputText] = useState('');
  const [customPrompt, setCustomPrompt] = useState('');
  const [summaryText, setSummaryText] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerateSummary = async () => {
    const finalPrompt = customPrompt.trim()
      ? `${customPrompt.trim()}\n\n${inputText}`
      : inputText;

    try {
      setLoading(true);

      const response = await fetch('http://localhost:3000/summarize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt: finalPrompt }),
      });

      const data = await response.json();
      setSummaryText(data.summary);
    } catch (error) {
      alert('Failed to generate summary');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <FileUpload onFileContent={setInputText} /> {/* 📁 File uploads set inputText */}
      <Copy value={inputText} onChange={(e) => setInputText(e.target.value)} />
      <CustomInput value={customPrompt} onChange={(e) => setCustomPrompt(e.target.value)} />
      <UploadButton
        text={loading ? 'Generating...' : 'Generate Summary'}
        onClick={handleGenerateSummary}
      />
      <SummaryArea value={summaryText} onChange={setSummaryText} />
    </div>
  );
};

export default SummaryPage;
