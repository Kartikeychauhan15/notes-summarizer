import React from "react";
import FileUpload from "./components/FileUpload";
import Copy from "./components/Copy";
import UploadButton from "./components/UploadButton";
import CustomInput from "./components/CustomInput";
import SummaryArea from "./components/SummaryArea";
import SummaryPage from "./components/SummaryPage";

function App() {
  return (
    <>
      <h1 className="text-3xl  font-bold  text-center mb-20 bg-gray-500">
        AI Powered Meeting Notes Summarizer
      </h1>
      {/* <FileUpload /> */}
      <SummaryPage />
      {/* <CustomInput/> */}
    </>

    // <div className="min-h-screen p-2">
    //   <h1 className="text-3xl  font-bold  text-center mb-20 bg-gray-500">AI Powered Meeting Notes Summarizer</h1>

    //   <FileUpload />
    //   <Copy/>
    //   <CustomInput/>
    //   <UploadButton text="Generate Summary"/>

    //   <SummaryArea/>
    // </div>
  );
}

export default App;
