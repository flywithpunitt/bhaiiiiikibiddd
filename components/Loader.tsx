
import React from 'react';

export const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center space-y-2">
      <div className="w-12 h-12 border-4 border-t-transparent border-teal-400 rounded-full animate-spin"></div>
      <p className="text-gray-400">Generating Bid...</p>
    </div>
  );
};
