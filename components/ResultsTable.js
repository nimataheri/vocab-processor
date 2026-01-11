import { useState } from 'react';

export default function ResultsTable({ results }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [typeFilter, setTypeFilter] = useState('All');

    if (!results.length) return null;

    // Filter results based on search term and active filters
    const filteredResults = results.filter(item => {
        // 1. Check Global Search
        let matchesSearch = true;
        if (searchTerm) {
            matchesSearch = false;
            const lowerTerm = searchTerm.toLowerCase();

            // Check input word
            if (item.word.toLowerCase().includes(lowerTerm)) matchesSearch = true;

            // Check error message
            if (item.error && item.error.toLowerCase().includes(lowerTerm)) matchesSearch = true;

            // Check successful data fields
            if (item.data) {
                const { translation, sentences, grammar, synonyms, antonyms, plural } = item.data;

                if (translation?.farsi?.includes(searchTerm)) matchesSearch = true;
                if (translation?.english?.toLowerCase().includes(lowerTerm)) matchesSearch = true;

                if (sentences?.some(s =>
                    s.german.toLowerCase().includes(lowerTerm) ||
                    s.english.toLowerCase().includes(lowerTerm)
                )) matchesSearch = true;

                if (plural?.toLowerCase().includes(lowerTerm)) matchesSearch = true;
                if (synonyms?.some(s => s.toLowerCase().includes(lowerTerm))) matchesSearch = true;
                if (antonyms?.some(s => s.toLowerCase().includes(lowerTerm))) matchesSearch = true;
            }
        }

        if (!matchesSearch) return false;

        // 2. Check Word Type Filter
        if (typeFilter !== 'All') {
            if (item.error) return false; // Hide errors if filtering by type, or maybe show? Let's hide for "Noun" etc.
            if (item.data?.grammar?.word_type !== typeFilter) return false;
        }

        return true;
    });

    return (
        <div className="glass-panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Results</h2>
                    <span style={{ color: '#888' }}>{filteredResults.length} shown / {results.length} total</span>
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                    {/* Type Filter */}
                    <select
                        value={typeFilter}
                        onChange={(e) => setTypeFilter(e.target.value)}
                        style={{
                            padding: '0.5rem',
                            borderRadius: '0.5rem',
                            background: 'rgba(0,0,0,0.2)',
                            color: '#fff',
                            border: '1px solid var(--border)',
                            cursor: 'pointer'
                        }}
                    >
                        <option value="All">All Types</option>
                        <option value="Noun">Nouns</option>
                        <option value="Verb">Verbs</option>
                        <option value="Adjective">Adjectives</option>
                    </select>

                    {/* Global Search */}
                    <input
                        type="text"
                        placeholder="Search results..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{
                            maxWidth: '200px',
                            padding: '0.5rem',
                            fontSize: '0.9rem',
                            backgroundColor: 'rgba(0,0,0,0.2)'
                        }}
                    />
                </div>
            </div>

            <div style={{ overflowX: 'auto' }}>
                <table style={{ borderCollapse: 'separate', borderSpacing: '0 8px' }}>
                    <thead>
                        <tr>
                            <th>German Input</th>
                            <th>Word Type</th>
                            <th>Translation</th>
                            <th>Plural</th>
                            <th>Synonyms</th>
                            <th>Antonyms</th>
                            <th>Auxiliary</th>
                            <th>Präteritum</th>
                            <th>Perfekt</th>
                            <th>Sentences</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredResults.map((item, index) => {
                            if (item.error) {
                                return (
                                    <tr key={index} style={{ backgroundColor: 'rgba(255, 0, 0, 0.1)' }}>
                                        <td style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>{item.word}</td>
                                        <td colSpan={9} style={{ color: '#ff6b6b', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>{item.error}</td>
                                    </tr>
                                );
                            }

                            const { grammar, translation, sentences } = item.data;
                            const typeColor = grammar?.word_type === 'Noun' ? 'badge-noun' :
                                grammar?.word_type === 'Verb' ? 'badge-verb' : 'badge-adjective';

                            const cellStyle = {
                                borderTop: '1px solid rgba(255,255,255,0.1)',
                                borderBottom: '1px solid rgba(255,255,255,0.1)',
                                paddingTop: '12px',
                                paddingBottom: '12px',
                                background: 'rgba(255,255,255,0.02)'
                            };

                            const firstCellStyle = { ...cellStyle, borderLeft: '1px solid rgba(255,255,255,0.1)', borderTopLeftRadius: '8px', borderBottomLeftRadius: '8px' };
                            const lastCellStyle = { ...cellStyle, borderRight: '1px solid rgba(255,255,255,0.1)', borderTopRightRadius: '8px', borderBottomRightRadius: '8px' };

                            return (
                                <tr key={index}>
                                    <td style={{ ...firstCellStyle, fontWeight: 'bold' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            {item.word}
                                            <a
                                                href={`https://www.dwds.de/wb/${item.word}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                title="View on DWDS"
                                                style={{
                                                    color: 'var(--primary)',
                                                    opacity: 0.7,
                                                    transition: 'opacity 0.2s'
                                                }}
                                                onMouseOver={e => e.currentTarget.style.opacity = 1}
                                                onMouseOut={e => e.currentTarget.style.opacity = 0.7}
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                                                    <polyline points="15 3 21 3 21 9"></polyline>
                                                    <line x1="10" y1="14" x2="21" y2="3"></line>
                                                </svg>
                                            </a>
                                        </div>
                                    </td>
                                    <td style={cellStyle}>
                                        <span className={`badge ${typeColor}`}>
                                            {grammar?.word_type}
                                        </span>
                                    </td>
                                    <td style={cellStyle}>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                            <span style={{ color: '#fff' }}>{translation?.farsi}</span>
                                            <span style={{ color: '#888', fontSize: '0.9em' }}>{translation?.english}</span>
                                        </div>
                                    </td>
                                    <td style={{ ...cellStyle, fontSize: '0.9em' }}>
                                        {item.data.plural || '-'}
                                    </td>
                                    <td style={{ ...cellStyle, fontSize: '0.9em', maxWidth: '150px' }}>
                                        {item.data.synonyms?.length > 0 ? item.data.synonyms.join(', ') : '-'}
                                    </td>
                                    <td style={{ ...cellStyle, fontSize: '0.9em', maxWidth: '150px' }}>
                                        {item.data.antonyms?.length > 0 ? item.data.antonyms.join(', ') : '-'}
                                    </td>
                                    <td style={{ ...cellStyle, fontSize: '0.9em' }}>
                                        {grammar?.word_type === 'Verb' ? grammar.auxiliary : '-'}
                                    </td>
                                    <td style={{ ...cellStyle, fontSize: '0.9em' }}>
                                        {grammar?.word_type === 'Verb' ? grammar.praeteritum : '-'}
                                    </td>
                                    <td style={{ ...cellStyle, fontSize: '0.9em' }}>
                                        {grammar?.word_type === 'Verb' ? grammar.perfekt : '-'}
                                    </td>
                                    <td style={lastCellStyle}>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.9em' }}>
                                            {sentences?.map((s, i) => (
                                                <div key={i} style={{ borderBottom: i < 2 ? '1px solid rgba(255,255,255,0.1)' : 'none', paddingBottom: i < 2 ? '4px' : '0' }}>
                                                    <div style={{ color: '#ddd' }}>{s.german}</div>
                                                    <div style={{ color: '#888' }}>{s.farsi} / {s.english}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
