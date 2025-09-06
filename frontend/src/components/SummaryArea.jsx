import React from "react";

const SummaryArea = ({ value, onChange }) => {
  const handleShare = () => {
    navigator.clipboard.writeText(value).then(() => {
      console.log("Summary copied to clipboard");
    });

const encodedSubject = encodeURIComponent("Shared Summary");
const encodedBody = encodeURIComponent(value);
const mailtoLink = `mailto:?subject=Shared Summary&body=${encodedBody}`;
// Log for testing
console.log("Opening mail client with:", mailtoLink);
const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&su=${encodedSubject}&body=${encodedBody}`;
window.open(gmailLink, "_blank");

    window.location.href = mailtoLink;
  };

  const handleDownload = () => {
    const blob = new Blob([value], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "summary.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mr-9 mt-8 absolute top-10 right-10 max-w-2xl space-y-4">
      <textarea
        placeholder="Generated summary will appear here..."
        className="mr-9 w-150 h-135 p-4 border border-gray-300 rounded-md font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />

      <div className="flex space-x-4">
        <button
          onClick={handleShare}
          className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
        >
          📤 Share via Email
        </button>

        <button
          onClick={handleDownload}
          className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition"
        >
          📥 Download .txt
        </button>
      </div>
    </div>
  );
};

export default SummaryArea;
