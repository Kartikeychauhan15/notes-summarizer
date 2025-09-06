const Copy = ({ value, onChange }) => {
  return (
    <div className="flex flex-col items-start ml-7 mt-7">
      <h2 className="relative ml-40 m-2 text-2xl">OR</h2>

      <textarea
        className="relative flex items-start w-100 h-40 p-4 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
        placeholder="Copy it in clipboard"
        value={value}
        onChange={onChange}
      />
    </div>
  );
};

export default Copy;
