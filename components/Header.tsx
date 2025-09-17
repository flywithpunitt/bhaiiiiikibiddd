
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="py-6">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-200 via-white to-gray-300">
          AI Bid Writer
        </h1>
        <p className="mt-2 text-lg text-gray-400">
          Generate Professional Bids in Seconds
        </p>
      </div>
    </header>
  );
};
