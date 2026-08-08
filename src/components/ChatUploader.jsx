import React, { useCallback, useState } from 'react';
import './ChatUploader.css';

const ChatUploader = ({ onUpload, isProcessing }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [pastedText, setPastedText] = useState('');

  const handlePasteSubmit = () => {
    if (pastedText.trim()) {
      onUpload(pastedText);
    }
  };

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const processFile = (file) => {
    if (!file) return;
    
    // Check if it's a text file
    if (file.type !== 'text/plain' && !file.name.endsWith('.txt')) {
      alert('Please upload a valid WhatsApp chat export (.txt file)');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      onUpload(e.target.result);
    };
    reader.onerror = () => {
      alert('Error reading file. Please try again.');
    };
    reader.readAsText(file);
  };

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    processFile(file);
  }, [onUpload]);

  const handleFileInput = (e) => {
    const file = e.target.files[0];
    processFile(file);
  };

  if (isProcessing) {
    return (
      <div className="uploader-container animate-fade-in">
        <div className="glass-panel loading-state">
          <div className="spinner pulse-animation"></div>
          <div className="loading-text">Extracting the signal from the noise...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="uploader-container animate-fade-in">
      <div 
        className={`glass-panel drop-zone ${isDragging ? 'active' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => document.getElementById('chat-upload').click()}
      >
        <svg className="upload-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
        </svg>
        <div className="upload-text">Drag & Drop your WhatsApp Chat (.txt)</div>
        <div className="upload-hint">or click to browse from your device</div>
        
        <input 
          id="chat-upload"
          type="file" 
          accept=".txt,text/plain"
          onChange={handleFileInput}
        />
        
        <button className="btn btn-primary" onClick={(e) => { e.stopPropagation(); document.getElementById('chat-upload').click(); }}>
          Select File
        </button>
      </div>

      <div className="paste-divider">
        <span>OR</span>
      </div>

      <div className="glass-panel paste-zone">
        <textarea 
          placeholder="Paste your WhatsApp chat export here..."
          value={pastedText}
          onChange={(e) => setPastedText(e.target.value)}
          className="paste-input"
        ></textarea>
        <button 
          className="btn btn-primary paste-submit" 
          onClick={handlePasteSubmit}
          disabled={!pastedText.trim()}
        >
          Process Pasted Text
        </button>
      </div>
    </div>
  );
};

export default ChatUploader;
