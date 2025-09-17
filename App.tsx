
import React, { useState, useCallback } from 'react';
import { generateBid } from './services/geminiService';
import { Header } from './components/Header';
import { BidForm, BidFormState } from './components/BidForm';
import { GeneratedBid } from './components/GeneratedBid';
import { Loader } from './components/Loader';
import { ErrorDisplay } from './components/ErrorDisplay';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  const [generatedBid, setGeneratedBid] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateBid = useCallback(async (formData: BidFormState) => {
    setIsLoading(true);
    setError(null);
    setGeneratedBid('');

    try {
      const bid = await generateBid(formData.projectDescription, formData.clientName, formData.userName);
      setGeneratedBid(bid);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans flex flex-col">
      <div className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 h-full w-full bg-gray-900 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
        <div className="absolute top-0 right-0 -z-10 h-64 w-64 rounded-full bg-gradient-to-r from-teal-500 to-cyan-600 opacity-20 blur-3xl filter"></div>
        <div className="absolute bottom-0 left-0 -z-10 h-64 w-64 rounded-full bg-gradient-to-r from-purple-600 to-indigo-700 opacity-20 blur-3xl filter"></div>
        
        <Header />

        <main className="container mx-auto px-4 py-8 md:py-12 flex-grow">
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-700 shadow-2xl shadow-black/20">
              <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-cyan-400 mb-4">Project Details</h2>
              <p className="text-gray-400 mb-6">Enter the client's project information below to generate a professional proposal.</p>
              <BidForm onSubmit={handleGenerateBid} isLoading={isLoading} />
            </div>

            <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-700 flex flex-col shadow-2xl shadow-black/20">
              <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400 mb-4">Generated Bid</h2>
              <div className="flex-grow flex items-center justify-center rounded-lg bg-gray-900/50 border border-gray-700 p-4 min-h-[300px]">
                {isLoading && <Loader />}
                {error && <ErrorDisplay message={error} />}
                {!isLoading && !error && generatedBid && <GeneratedBid bid={generatedBid} />}
                {!isLoading && !error && !generatedBid && (
                  <p className="text-gray-500 text-center">Your generated bid will appear here.</p>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default App;
