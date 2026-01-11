'use client';

import { useState, useEffect } from 'react';
import InputSection from '@/components/InputSection';
import ResultsTable from '@/components/ResultsTable';
import ProcessorStatus from '@/components/ProcessorStatus';
import UserProfile from '@/components/UserProfile';
import { generateExcel } from '@/lib/excel';

export default function Home() {
  const [apiKey, setApiKey] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState([]);
  const [progress, setProgress] = useState({ current: 0, total: 0, currentWord: '' });
  const [showProfile, setShowProfile] = useState(false);
  const [userName, setUserName] = useState('Guest');

  // Batch Mode State
  const [isBatchMode, setIsBatchMode] = useState(false);
  const [downloadReady, setDownloadReady] = useState(false);
  const [excelUrl, setExcelUrl] = useState(null);

  // Load profile on start
  useEffect(() => {
    const saved = localStorage.getItem('vocab_user_profile');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.apiKey) setApiKey(parsed.apiKey);
      if (parsed.name) setUserName(parsed.name);
    } else {
      setTimeout(() => setShowProfile(true), 1000);
    }
  }, []);

  const handleUpdateProfile = (profile) => {
    setApiKey(profile.apiKey);
    setUserName(profile.name);
  };

  const handleDownloadExcel = () => {
    if (excelUrl) {
      const a = document.createElement('a');
      a.href = excelUrl;
      const now = new Date();
      const timestamp = now.toISOString().replace(/[:.]/g, '-').slice(0, 19);
      a.download = `vocab-batch-${timestamp}.xlsx`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };

  const handleStartProcessing = async (words) => {
    if (!apiKey) {
      alert("Please configure your API Key in the User Profile first.");
      setShowProfile(true);
      return;
    }

    setIsProcessing(true);
    setResults([]); // Clear previous results
    setDownloadReady(false);
    setExcelUrl(null);
    setProgress({ current: 0, total: words.length, currentWord: '' });

    // Local array to accumulate batch results if in batch mode
    // (We also update state.results so we can generate Excel later, 
    // but we use isBatchMode to hide the table)
    let accumulatedResults = [];

    for (let i = 0; i < words.length; i++) {
      const word = words[i];
      setProgress(prev => ({ ...prev, currentWord: word }));

      let resultItem = { word, data: null, error: null };

      try {
        const response = await fetch('/api/process', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ word, apiKey })
        });

        const data = await response.json();
        resultItem = {
          word,
          data: response.ok ? data : null,
          error: response.ok ? null : data.error
        };

      } catch (e) {
        resultItem = { word, error: "Network Error" };
      }

      // Update State
      setResults(prev => [...prev, resultItem]);
      accumulatedResults.push(resultItem);

      setProgress(prev => ({ ...prev, current: i + 1 }));
    }

    // Finished
    setIsProcessing(false);
    setProgress(prev => ({ ...prev, currentWord: '' }));

    if (isBatchMode) {
      // Generate Excel
      const blob = generateExcel(accumulatedResults);
      const url = URL.createObjectURL(blob);
      setExcelUrl(url);
      setDownloadReady(true);
    }
  };

  return (
    <main className="container">
      <header style={{ marginBottom: '3rem', textAlign: 'center', position: 'relative' }}>
        <div style={{ position: 'absolute', right: 0, top: 0 }}>
          <button
            onClick={() => setShowProfile(true)}
            style={{
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.2)',
              color: '#fff',
              padding: '0.5rem 1rem',
              borderRadius: '20px',
              cursor: 'pointer',
              fontSize: '0.9rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
          >
            <span>👤</span>
            {userName}
          </button>
        </div>

        <h1 style={{
          fontSize: '3rem',
          background: 'linear-gradient(to right, #fff, #a5b4fc)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '1rem'
        }}>
          German Vocab Processor
        </h1>
        <p style={{ color: '#888' }}>
          Expert analysis powered by AI. Welcome, {userName}.
        </p>
      </header>

      <UserProfile
        isOpen={showProfile}
        onClose={() => setShowProfile(false)}
        onUpdateProfile={handleUpdateProfile}
      />

      <div style={{ display: 'grid', gap: '2rem' }}>
        <InputSection
          onStartProcessing={handleStartProcessing}
          isProcessing={isProcessing}
          isBatchMode={isBatchMode}
          onBatchModeChange={setIsBatchMode}
        />

        {(isProcessing || progress.total > 0) && (
          <ProcessorStatus
            total={progress.total}
            current={progress.current}
            isProcessing={isProcessing}
            currentWord={progress.currentWord}
          />
        )}

        {/* Show Download Button if Batch Mode Finished */}
        {isBatchMode && downloadReady && (
          <div className="glass-panel" style={{ textAlign: 'center', padding: '3rem' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>🎉 Batch Processing Complete!</h2>
            <p style={{ marginBottom: '2rem', color: '#aaa' }}>
              Successfully processed {results.length} words.
            </p>
            <button
              className="btn-primary"
              onClick={handleDownloadExcel}
              style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}
            >
              Download Excel Results
            </button>
            <button
              onClick={() => {
                setDownloadReady(false);
                setResults([]);
                setProgress({ current: 0, total: 0, currentWord: '' });
              }}
              style={{
                marginLeft: '1rem',
                background: 'transparent',
                border: 'none',
                color: '#666',
                cursor: 'pointer',
                textDecoration: 'underline'
              }}
            >
              Start New Batch
            </button>
          </div>
        )}

        {/* Only show table if NOT in batch mode */}
        {!isBatchMode && (
          <ResultsTable results={results} />
        )}
      </div>
    </main>
  );
}
