"use client";

import React, { useState } from 'react';
import { Container, Typography, Box, Alert, Fade, Button, CircularProgress } from '@mui/material';
import { Refresh, ErrorOutline } from '@mui/icons-material';
import UserDetailsForm, { UserData } from '@/components/fitness/UserDetailsForm';
import PlanDisplay from '@/components/fitness/PlanDisplay';

// Error response type from API
interface ApiError {
    error: string;
    code?: string;
    retryAfter?: number;
    details?: string;
}

export default function CreatePlan() {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<ApiError | null>(null);
    const [plan, setPlan] = useState(null);
    const [lastFormData, setLastFormData] = useState<UserData | null>(null);

    const handleGeneratePlan = async (data: UserData) => {
        setIsLoading(true);
        setError(null);
        setLastFormData(data);

        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 60000); // 60s timeout

            const response = await fetch('/api/generate-plan', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ user: data }),
                signal: controller.signal,
            });

            clearTimeout(timeoutId);

            const result = await response.json();

            if (!response.ok) {
                setError({
                    error: result.error || 'Failed to generate plan',
                    code: result.code,
                    retryAfter: result.retryAfter,
                    details: result.details,
                });
                return;
            }

            setPlan(result.plan);
        } catch (err: unknown) {
            if (err instanceof Error && err.name === 'AbortError') {
                setError({
                    error: 'Request timed out. The AI is taking too long. Please try again.',
                    code: 'TIMEOUT',
                });
            } else {
                setError({
                    error: 'Network error. Please check your connection and try again.',
                    code: 'NETWORK_ERROR',
                });
            }
        } finally {
            setIsLoading(false);
        }
    };

    const handleRetry = () => {
        if (lastFormData) {
            handleGeneratePlan(lastFormData);
        }
    };

    const handleReset = () => {
        setPlan(null);
        setError(null);
        setLastFormData(null);
    };

    const getErrorMessage = () => {
        if (!error) return null;

        switch (error.code) {
            case 'RATE_LIMIT':
                return `${error.error} ${error.retryAfter ? `(${Math.ceil(error.retryAfter / 60)} minutes)` : ''}`;
            case 'API_KEY_MISSING':
                return 'Server configuration error. Please contact support.';
            case 'INVALID_REQUEST':
                return error.error;
            default:
                return error.error;
        }
    };

    return (
        <Container maxWidth="md" sx={{ py: { xs: 3, md: 6 } }}>
            <Box sx={{ mb: { xs: 4, md: 6 }, textAlign: 'center' }}>
                <Typography
                    variant="h3"
                    component="h1"
                    gutterBottom
                    fontWeight="bold"
                    color="primary"
                    sx={{ fontSize: { xs: '1.75rem', sm: '2.5rem', md: '3rem' } }}
                >
                    Create Your Custom Plan
                </Typography>
                <Typography variant="subtitle1" color="text.secondary">
                    Tell us about yourself and let Gemini AI craft your perfect routine.
                </Typography>
            </Box>

            {error && (
                <Alert
                    severity={error.code === 'RATE_LIMIT' ? 'warning' : 'error'}
                    sx={{ mb: 4 }}
                    icon={<ErrorOutline />}
                    action={
                        error.code !== 'RATE_LIMIT' && lastFormData ? (
                            <Button
                                color="inherit"
                                size="small"
                                startIcon={<Refresh />}
                                onClick={handleRetry}
                                disabled={isLoading}
                            >
                                Retry
                            </Button>
                        ) : undefined
                    }
                >
                    <Typography variant="body2" fontWeight="medium">
                        {getErrorMessage()}
                    </Typography>
                    {error.details && process.env.NODE_ENV === 'development' && (
                        <Typography variant="caption" display="block" sx={{ mt: 0.5, opacity: 0.7 }}>
                            Debug: {error.details}
                        </Typography>
                    )}
                </Alert>
            )}

            {isLoading && (
                <Box sx={{ textAlign: 'center', py: 6 }}>
                    <CircularProgress size={60} thickness={4} />
                    <Typography variant="h6" sx={{ mt: 3 }} color="text.secondary">
                        Generating your personalized plan...
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                        This may take up to 30 seconds
                    </Typography>
                </Box>
            )}

            {!plan && !isLoading && (
                <Fade in={!plan && !isLoading}>
                    <Box>
                        <UserDetailsForm onSubmit={handleGeneratePlan} isLoading={isLoading} />
                    </Box>
                </Fade>
            )}

            {plan && !isLoading && (
                <Fade in={!!plan && !isLoading}>
                    <Box>
                        <PlanDisplay plan={plan} onReset={handleReset} />
                    </Box>
                </Fade>
            )}
        </Container>
    );
}
