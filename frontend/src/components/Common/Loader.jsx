import React from "react";

const Loader = ({ fullPage = false }) => {
  const loader = (
    <div className="flex flex-col items-center justify-center gap-4">
      <div className="relative">
        <div className="w-12 h-12 border-4 border-indigo-100 rounded-full"></div>
        <div className="absolute top-0 left-0 w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
      <p className="text-sm font-medium text-gray-500 animate-pulse">
        Loading data...
      </p>
    </div>
  );

  if (fullPage) {
    return (
      <div className="fixed inset-0 bg-white/60 backdrop-blur-sm z-100 flex items-center justify-center">
        {loader}
      </div>
    );
  }

  return <div className="p-8">{loader}</div>;
};

export default Loader;
