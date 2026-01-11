export default function ProcessorStatus({ total, current, isProcessing, currentWord }) {
    if (total === 0) return null;

    const percentage = Math.round((current / total) * 100);

    return (
        <div style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                <span>
                    {isProcessing ? 'Processing' : 'Finished'}:
                    {currentWord ? <span style={{ color: 'var(--primary)', fontWeight: 'bold', marginLeft: '0.5rem' }}>{currentWord}</span> : ''}
                </span>
                <span>{percentage}% ({current}/{total})</span>
            </div>

            <div style={{
                width: '100%',
                height: '8px',
                background: 'rgba(255,255,255,0.1)',
                borderRadius: '999px',
                overflow: 'hidden'
            }}>
                <div style={{
                    height: '100%',
                    width: `${percentage}%`,
                    background: 'hsl(var(--primary))',
                    transition: 'width 0.3s ease'
                }} />
            </div>
        </div>
    );
}
