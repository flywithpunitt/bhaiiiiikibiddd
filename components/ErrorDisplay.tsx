
import React from 'react';

interface ErrorDisplayProps {
  message: string;
}

export const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ message }) => {
  return (
    <div className="text-center text-red-400 bg-red-900/30 border border-red-500/50 p-4 rounded-lg">
      <p className="font-semibold">An Error Occurred</p>
      <p className="text-sm">{message}</p>
    </div>
  );
};
