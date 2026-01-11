import { useState, useEffect } from 'react';

export default function UserProfile({ isOpen, onClose, onUpdateProfile }) {
    const [profile, setProfile] = useState({
        name: 'Guest',
        apiKey: '',
        historyData: [] // Placeholder for parsed files/history
    });

    useEffect(() => {
        const saved = localStorage.getItem('vocab_user_profile');
        if (saved) {
            setProfile(JSON.parse(saved));
        }
    }, [isOpen]);

    const handleSave = () => {
        localStorage.setItem('vocab_user_profile', JSON.stringify(profile));
        onUpdateProfile(profile);
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.8)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 1000,
            backdropFilter: 'blur(5px)'
        }}>
            <div className="glass-panel" style={{ width: '100%', maxWidth: '500px', margin: '1rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem' }}>
                    User Profile & Settings
                </h2>

                <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: '#aaa' }}>Your Name</label>
                    <input
                        type="text"
                        value={profile.name}
                        onChange={e => setProfile({ ...profile, name: e.target.value })}
                        placeholder="Learner"
                    />
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: '#aaa' }}>
                        OpenRouter API Key <span style={{ color: '#f87171' }}>*</span>
                    </label>
                    <input
                        type="password"
                        value={profile.apiKey}
                        onChange={e => setProfile({ ...profile, apiKey: e.target.value })}
                        placeholder="sk-or-..."
                        style={{ fontFamily: 'monospace' }}
                    />
                    <p style={{ fontSize: '0.8rem', color: '#666', marginTop: '0.5rem' }}>
                        Stored locally in your browser.
                    </p>
                </div>

                {/* Future: Section for Manage Uploads / History */}
                <div style={{ marginBottom: '2rem', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Data Storage</h3>
                    <p style={{ fontSize: '0.85rem', color: '#aaa' }}>
                        Your uploaded files and vocabulary history will be stored here in future updates.
                    </p>
                    <div style={{ marginTop: '0.5rem', fontSize: '0.85rem' }}>
                        <strong>Current Status:</strong> {profile.historyData?.length || 0} items in history.
                    </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                    <button
                        onClick={onClose}
                        style={{
                            padding: '0.75rem 1.5rem',
                            borderRadius: '0.5rem',
                            background: 'transparent',
                            color: '#aaa',
                            border: '1px solid rgba(255,255,255,0.1)',
                            cursor: 'pointer'
                        }}
                    >
                        Cancel
                    </button>
                    <button
                        className="btn-primary"
                        onClick={handleSave}
                        style={{
                            padding: '0.75rem 2rem',
                            borderRadius: '0.5rem',
                            border: 'none',
                            fontWeight: 'bold',
                            cursor: 'pointer'
                        }}
                    >
                        Save Profile
                    </button>
                </div>
            </div>
        </div>
    );
}
