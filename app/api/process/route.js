import { NextResponse } from 'next/server';
import { processWord } from '@/lib/llm';

export async function POST(request) {
    try {
        const { word, apiKey, model } = await request.json();

        if (!word) {
            return NextResponse.json({ error: 'Word is required' }, { status: 400 });
        }
        if (!apiKey) {
            return NextResponse.json({ error: 'API Key is required' }, { status: 400 });
        }

        const result = await processWord(word, apiKey, model);

        if (result.error) {
            return NextResponse.json(result, { status: 500 }); // Can distinguish 400 vs 500 based on error type later
        }

        return NextResponse.json(result);
    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
