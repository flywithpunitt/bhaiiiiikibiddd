
import React, { useState } from 'react';

export interface BidFormState {
  projectDescription: string;
  clientName: string;
  userName: string;
}

interface BidFormProps {
  onSubmit: (formData: BidFormState) => void;
  isLoading: boolean;
}

export const BidForm: React.FC<BidFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<BidFormState>({
    projectDescription: '',
    clientName: '',
    userName: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.projectDescription && formData.clientName && formData.userName) {
      onSubmit(formData);
    }
  };

  const isFormValid = formData.projectDescription.trim() !== '' && formData.clientName.trim() !== '' && formData.userName.trim() !== '';

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="userName" className="block text-sm font-medium text-gray-300 mb-1">Your Name</label>
        <input
          type="text"
          id="userName"
          name="userName"
          value={formData.userName}
          onChange={handleChange}
          placeholder="e.g., Nitin"
          className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-shadow"
          required
        />
      </div>
      <div>
        <label htmlFor="clientName" className="block text-sm font-medium text-gray-300 mb-1">Client's Name</label>
        <input
          type="text"
          id="clientName"
          name="clientName"
          value={formData.clientName}
          onChange={handleChange}
          placeholder="e.g., John Doe"
          className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-shadow"
          required
        />
      </div>
      <div>
        <label htmlFor="projectDescription" className="block text-sm font-medium text-gray-300 mb-1">Project Description</label>
        <textarea
          id="projectDescription"
          name="projectDescription"
          value={formData.projectDescription}
          onChange={handleChange}
          rows={6}
          placeholder="Paste the client's project requirements here..."
          className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-shadow"
          required
        />
      </div>
      <button
        type="submit"
        disabled={isLoading || !isFormValid}
        className="w-full py-3 px-4 font-semibold text-white rounded-lg transition-all duration-300 ease-in-out bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 disabled:opacity-50 disabled:cursor-not-allowed disabled:from-gray-600 disabled:to-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-cyan-500 shadow-lg hover:shadow-cyan-500/30"
      >
        {isLoading ? 'Generating...' : 'Generate Bid'}
      </button>
    </form>
  );
};
