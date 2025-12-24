"use client";

import { useEffect } from 'react';
import { Container, Typography, Box, Button, Paper } from '@mui/material';
import { ErrorOutline, Refresh, Home } from '@mui/icons-material';
import Link from 'next/link';

interface ErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error('Create Plan Error:', error);
    }, [error]);

    return (
        <Container maxWidth="sm" sx={{ py: 8 }}>
            <Paper
                elevation={3}
                sx={{
                    p: 6,
                    textAlign: 'center',
                    borderRadius: 4,
                    background: theme =>
                        theme.palette.mode === 'dark'
                            ? 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)'
                            : 'linear-gradient(135deg, #fff 0%, #f8fafc 100%)'
                }}
            >
                <Box
                    sx={{
                        width: 80,
                        height: 80,
                        borderRadius: '50%',
                        bgcolor: 'error.light',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mx: 'auto',
                        mb: 3
                    }}
                >
                    <ErrorOutline sx={{ fontSize: 40, color: 'error.contrastText' }} />
                </Box>

                <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
                    Oops! Something went wrong
                </Typography>

                <Typography color="text.secondary" paragraph>
                    We encountered an unexpected error while loading this page.
                    Don't worry, your data is safe.
                </Typography>

                {process.env.NODE_ENV === 'development' && (
                    <Paper
                        variant="outlined"
                        sx={{
                            p: 2,
                            mb: 3,
                            textAlign: 'left',
                            bgcolor: 'error.lighter',
                            borderColor: 'error.light'
                        }}
                    >
                        <Typography variant="caption" component="pre" sx={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                            {error.message}
                        </Typography>
                    </Paper>
                )}

                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Button
                        variant="contained"
                        startIcon={<Refresh />}
                        onClick={reset}
                        size="large"
                    >
                        Try Again
                    </Button>
                    <Button
                        variant="outlined"
                        startIcon={<Home />}
                        component={Link}
                        href="/"
                        size="large"
                    >
                        Go Home
                    </Button>
                </Box>
            </Paper>
        </Container>
    );
}
