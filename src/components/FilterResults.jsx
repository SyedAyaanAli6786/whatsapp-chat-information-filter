import React from 'react';
import './FilterResults.css';

const FilterResults = ({ results, onReset }) => {
  const { important, ignoredCount, summary } = results;

  return (
    <div className="results-container animate-fade-in">
      {summary && (
        <div className="glass-panel summary-panel">
          <h2 className="summary-title">✨ Chat Summary</h2>
          <p className="summary-text">{summary}</p>
        </div>
      )}
      <div className="stats-grid">
        <div className="glass-card stat-card">
          <div className="stat-icon success">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          </div>
          <div className="stat-content">
            <h3>Important Updates</h3>
            <div className="stat-value">{important.length}</div>
          </div>
        </div>
        
        <div className="glass-card stat-card">
          <div className="stat-icon warning">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
          </div>
          <div className="stat-content">
            <h3>Noise Ignored</h3>
            <div className="stat-value">{ignoredCount}</div>
          </div>
        </div>
      </div>

      <div className="important-section">
        <h2 className="section-title">
          Today's Important Updates
        </h2>
        
        {important.length > 0 ? (
          <div className="messages-list">
            {important.map((msg, index) => (
              <div key={index} className="glass-card message-card">
                <svg className="check-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <div className="message-content">
                  <div className="message-meta">
                    <span className="sender-badge">{msg.sender}</span>
                    <span className="timestamp">{msg.timestamp}</span>
                  </div>
                  <div className="message-text">{msg.content}</div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="glass-panel empty-state">
            <p>No important updates found in this chat.</p>
          </div>
        )}
      </div>

      <div className="actions">
        <button className="btn btn-secondary" onClick={onReset}>
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="18" height="18" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
          Upload Another File
        </button>
      </div>
    </div>
  );
};

export default FilterResults;
