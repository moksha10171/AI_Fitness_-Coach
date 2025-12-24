import { NextRequest, NextResponse } from 'next/server';

// External API endpoint for fitness plan generation
const EXTERNAL_API_URL = 'https://bmreducation.in/api/v5/ai-fitness/generate.php';

// Error codes for structured error handling
export const ErrorCodes = {
    RATE_LIMIT: 'RATE_LIMIT',
    INVALID_REQUEST: 'INVALID_REQUEST',
    API_ERROR: 'API_ERROR',
    NETWORK_ERROR: 'NETWORK_ERROR',
    TIMEOUT: 'TIMEOUT',
    UNKNOWN: 'UNKNOWN',
} as const;

// Request timeout (60 seconds)
const REQUEST_TIMEOUT_MS = 60000;

export async function POST(req: NextRequest) {
    const startTime = Date.now();

    try {
        // 1. Parse and validate request
        let body;
        try {
            body = await req.json();
        } catch {
            return NextResponse.json(
                { error: 'Invalid JSON in request body', code: ErrorCodes.INVALID_REQUEST },
                { status: 400 }
            );
        }

        const { user } = body;

        if (!user || typeof user !== 'object') {
            return NextResponse.json(
                { error: 'User data is required and must be an object', code: ErrorCodes.INVALID_REQUEST },
                { status: 400 }
            );
        }

        // Validate required fields
        const requiredFields = ['name', 'age', 'gender', 'height', 'weight', 'goal', 'level', 'location', 'diet'];
        const missingFields = requiredFields.filter(field => !user[field]);
        if (missingFields.length > 0) {
            return NextResponse.json(
                { error: `Missing required fields: ${missingFields.join(', ')}`, code: ErrorCodes.INVALID_REQUEST },
                { status: 400 }
            );
        }

        // 2. Prepare request body for external API
        const apiRequestBody = {
            name: user.name,
            age: Number(user.age),
            gender: user.gender,
            height: Number(user.height),
            weight: Number(user.weight),
            level: user.level,
            goal: user.goal,
            location: user.location,
            diet: user.diet,
            medical: user.medical || ''
        };

        // 3. Call external API with timeout
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

        let response;
        try {
            response = await fetch(EXTERNAL_API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(apiRequestBody),
                signal: controller.signal,
            });
        } catch (err) {
            clearTimeout(timeoutId);

            if (err instanceof Error && err.name === 'AbortError') {
                return NextResponse.json(
                    { error: 'Request timed out. Please try again.', code: ErrorCodes.TIMEOUT },
                    { status: 504 }
                );
            }

            console.error('Network error calling external API:', err);
            return NextResponse.json(
                { error: 'Failed to connect to AI service. Please try again.', code: ErrorCodes.NETWORK_ERROR },
                { status: 503 }
            );
        }

        clearTimeout(timeoutId);

        // 4. Handle external API response
        const result = await response.json();

        if (!response.ok) {
            // Handle rate limit
            if (response.status === 429) {
                return NextResponse.json(
                    {
                        error: result.error || 'Rate limit exceeded. Please try again later.',
                        code: ErrorCodes.RATE_LIMIT,
                        retryAfter: 3600 // 1 hour
                    },
                    { status: 429, headers: { 'Retry-After': '3600' } }
                );
            }

            // Handle validation errors
            if (response.status === 400) {
                return NextResponse.json(
                    {
                        error: result.error || 'Invalid request',
                        code: ErrorCodes.INVALID_REQUEST,
                        details: result.errors?.join(', ')
                    },
                    { status: 400 }
                );
            }

            // Handle other errors
            return NextResponse.json(
                {
                    error: result.error || 'Failed to generate plan',
                    code: ErrorCodes.API_ERROR,
                    details: result.message
                },
                { status: response.status }
            );
        }

        // 5. Validate success response structure
        if (!result.success || !result.plan) {
            console.error('Invalid API response structure:', result);
            return NextResponse.json(
                { error: 'Invalid response from AI service', code: ErrorCodes.API_ERROR },
                { status: 500 }
            );
        }

        const duration = Date.now() - startTime;
        console.log(`Plan generated successfully in ${duration}ms via external API`);

        // 6. Return plan with metadata
        return NextResponse.json({
            plan: result.plan,
            user: result.user,
            meta: {
                generatedAt: result.metadata?.generated_at || new Date().toISOString(),
                durationMs: duration,
                model: result.metadata?.model || 'gemini-ai',
            }
        });

    } catch (error) {
        console.error('Unexpected API Error:', error);
        return NextResponse.json(
            {
                error: 'An unexpected error occurred. Please try again.',
                code: ErrorCodes.UNKNOWN,
                details: process.env.NODE_ENV === 'development' && error instanceof Error ? error.message : undefined
            },
            { status: 500 }
        );
    }
}
