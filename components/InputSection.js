import { useState } from 'react';
// import { Upload, Play, FileText } from 'lucide-react'; // Uncomment when installed

export default function InputSection({ onStartProcessing, isProcessing, isBatchMode, onBatchModeChange }) {
    const [input, setInput] = useState('');

    const handleStart = () => {
        if (!input.trim()) return;
        const words = input.split(/[\n,]+/).map(w => w.trim()).filter(w => w);
        onStartProcessing(words);
    };

    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            const text = event.target.result;
            // Simple CSV/Text parsing: just take the raw text, maybe replace commas with newlines if needed,
            // but the input logic already handles newlines and commas.
            // If it's a true CSV with headers, we might want to strip them, but let's assume simple list first.
            setInput(text);
        };
        reader.readAsText(file);
    };

    return (
        <div className="glass-panel" style={{ marginBottom: '2rem' }}>
            <h2 style={{ marginBottom: '1rem', fontSize: '1.5rem', fontWeight: 'bold' }}>
                Input Vocabulary
            </h2>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <p style={{ color: 'var(--gray-400)', margin: 0 }}>
                    Paste your German words here or upload a CSV/TXT file.
                </p>
                <label className="btn" style={{
                    background: 'rgba(255,255,255,0.1)',
                    fontSize: '0.8rem',
                    padding: '0.5rem 1rem',
                    cursor: 'pointer'
                }}>
                    Upload CSV
                    <input
                        type="file"
                        accept=".csv,.txt"
                        onChange={handleFileUpload}
                        style={{ display: 'none' }}
                    />
                </label>
            </div>

            <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Haus&#10;laufen&#10;schön"
                rows={6}
                disabled={isProcessing}
                style={{
                    marginBottom: '1rem',
                    fontFamily: 'monospace',
                    resize: 'vertical'
                }}
            />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', color: '#ccc' }}>
                    <input
                        type="checkbox"
                        checked={isBatchMode}
                        onChange={(e) => onBatchModeChange(e.target.checked)}
                    />
                    <span>Batch Mode (Silent & Excel Export)</span>
                </label>

                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button
                        className="btn btn-primary"
                        onClick={handleStart}
                        disabled={isProcessing || !input.trim()}
                    >
                        {isProcessing ? 'Processing...' : 'Start Processing'}
                    </button>
                </div>
            </div>
        </div>
    );
}
