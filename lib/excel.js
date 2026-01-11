import * as XLSX from 'xlsx';

export const generateExcel = (results) => {
    // Transform data for Excel
    const rows = results.map((item, index) => {
        if (item.error) {
            return {
                '#': index + 1,
                'German Input': item.word,
                'Error': item.error
            };
        }

        const { grammar, translation, sentences, synonyms, antonyms, plural } = item.data;

        const formatSentence = (s) => {
            if (!s) return '';
            return `${s.german}\n${s.english}\n${s.farsi}`;
        };

        return {
            '#': index + 1,
            'German Input': item.word,
            'Word Type': grammar?.word_type || '',
            'Farsi Translation': translation?.farsi || '',
            'English Translation': translation?.english || '',
            'Plural': plural || '',
            'Synonyms': synonyms ? synonyms.join(', ') : '',
            'Antonyms': antonyms ? antonyms.join(', ') : '',
            'Auxiliary': grammar?.auxiliary || '',
            'Präteritum': grammar?.praeteritum || '',
            'Perfekt': grammar?.perfekt || '',
            'Sentence 1': formatSentence(sentences?.[0]),
            'Sentence 2': formatSentence(sentences?.[1]),
            'Sentence 3': formatSentence(sentences?.[2])
        };
    });

    // Create workbook and worksheet
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(rows);

    // Auto-width columns (simple heuristic)
    const colWidths = Object.keys(rows[0] || {}).map(key => ({
        wch: key.includes('Sentence') ? 50 : Math.max(key.length, 15)
    }));
    ws['!cols'] = colWidths;

    // Apply basic cell style logic (Note: sheetjs basic version has limited styling without pro version, 
    // but we can try to ensure newlines are respected by the cell alignment inference in some viewers,
    // or just rely on the content having \n. 
    // The previous implementation used json_to_sheet which doesn't really support deep styling params in the free version easily.
    // However, widely used 'xlsx' styling often requires 'xlsx-style' or pro for 'alignment: { wrapText: true }'.
    // Standard xlsx package does not write style objects to file in the community edition.
    // We will stick to the basic output but ensure the column width is wide enough to make wrapping usually default in users' viewers
    // or at least readable).

    XLSX.utils.book_append_sheet(wb, ws, "Vocabulary");

    // Write to buffer
    const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });

    // Create Blob and download
    const data = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8' });
    return data;
};
