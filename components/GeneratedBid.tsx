
import React, { useState, useEffect } from 'react';
import { ClipboardIcon } from './icons/ClipboardIcon';
import { CheckIcon } from './icons/CheckIcon';

interface GeneratedBidProps {
  bid: string;
}

export const GeneratedBid: React.FC<GeneratedBidProps> = ({ bid }) => {
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (isCopied) {
      const timer = setTimeout(() => setIsCopied(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [isCopied]);

  const handleCopy = () => {
    navigator.clipboard.writeText(bid);
    setIsCopied(true);
  };

  return (
    <div className="w-full h-full relative group">
      <button
        onClick={handleCopy}
        className="absolute top-2 right-2 p-2 rounded-md bg-gray-700/50 text-gray-400 hover:bg-gray-600 hover:text-white transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
        aria-label="Copy to clipboard"
      >
        {isCopied ? <CheckIcon className="w-5 h-5 text-green-400" /> : <ClipboardIcon className="w-5 h-5" />}
      </button>
      <div className="w-full h-full overflow-y-auto pr-4">
        <p className="text-gray-200 whitespace-pre-wrap leading-relaxed">{bid}</p>
      </div>
    </div>
  );
};
