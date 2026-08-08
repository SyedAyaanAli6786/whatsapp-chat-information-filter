import { useState } from 'react';
import './App.css';
import ChatUploader from './components/ChatUploader';
import FilterResults from './components/FilterResults';
import { parseWhatsAppChat } from './utils/parser';

function App() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState(null);

  const handleFileUpload = async (fileContent) => {
    setIsProcessing(true);
    try {
      // Mock processing delay to show loading state (2 seconds)
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const parsedData = parseWhatsAppChat(fileContent);
      setResults(parsedData);
    } catch (error) {
      console.error("Error parsing chat:", error);
      alert("Failed to parse chat file. Please make sure it's a valid WhatsApp export.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReset = () => {
    setResults(null);
  };

  return (
    <div className="container">
      <header className="header animate-fade-in">
        <h1>WhatsApp Filter ✨</h1>
        <p>Upload your exported WhatsApp chat to instantly separate the noise from the important updates.</p>
      </header>

      <main>
        {!results ? (
          <ChatUploader onUpload={handleFileUpload} isProcessing={isProcessing} />
        ) : (
          <FilterResults results={results} onReset={handleReset} />
        )}
      </main>
    </div>
  );
}

export default App;
