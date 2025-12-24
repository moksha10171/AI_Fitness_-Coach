import { NextRequest, NextResponse } from 'next/server';

// ElevenLabs API configuration
const ELEVENLABS_API_URL = 'https://api.elevenlabs.io/v1/text-to-speech';
const DEFAULT_VOICE_ID = 'JBFqnCBsd6RMkjVDRZzb'; // George - professional male voice

export async function POST(req: NextRequest) {
    try {
        const apiKey = process.env.ELEVENLABS_API_KEY;

        if (!apiKey) {
            return NextResponse.json(
                { error: 'ElevenLabs API key not configured', fallback: true },
                { status: 500 }
            );
        }

        const { text, voiceId } = await req.json();

        if (!text || typeof text !== 'string') {
            return NextResponse.json(
                { error: 'Text is required' },
                { status: 400 }
            );
        }

        // Limit text length to prevent abuse (ElevenLabs has character limits)
        const truncatedText = text.slice(0, 5000);

        const response = await fetch(`${ELEVENLABS_API_URL}/${voiceId || DEFAULT_VOICE_ID}`, {
            method: 'POST',
            headers: {
                'Accept': 'audio/mpeg',
                'Content-Type': 'application/json',
                'xi-api-key': apiKey,
            },
            body: JSON.stringify({
                text: truncatedText,
                model_id: 'eleven_monolingual_v1',
                voice_settings: {
                    stability: 0.5,
                    similarity_boost: 0.75,
                    style: 0.0,
                    use_speaker_boost: true
                }
            }),
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error('ElevenLabs API error:', response.status, errorText);

            // Return fallback flag so client can use browser TTS
            return NextResponse.json(
                { error: 'TTS generation failed', fallback: true, details: errorText },
                { status: response.status }
            );
        }

        // Return audio as stream
        const audioBuffer = await response.arrayBuffer();

        return new NextResponse(audioBuffer, {
            headers: {
                'Content-Type': 'audio/mpeg',
                'Content-Length': audioBuffer.byteLength.toString(),
            },
        });

    } catch (error) {
        console.error('TTS API Error:', error);
        return NextResponse.json(
            { error: 'Failed to generate speech', fallback: true },
            { status: 500 }
        );
    }
}
