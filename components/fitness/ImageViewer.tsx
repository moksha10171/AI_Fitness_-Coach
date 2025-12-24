"use client";

import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogTitle, IconButton, Box, Typography, CircularProgress, Button } from '@mui/material';
import { Close, Refresh } from '@mui/icons-material';

interface ImageViewerProps {
    open: boolean;
    onClose: () => void;
    prompt: string;
    title: string;
}

export default function ImageViewer({ open, onClose, prompt, title }: ImageViewerProps) {
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const generateImage = React.useCallback(async () => {
        setLoading(true);
        // Use Pollinations AI for instant free generation demo
        const encodedPrompt = encodeURIComponent(prompt + ", realistic, detailed, 4k, photography");
        const url = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1024&height=1024&nologo=true&seed=${Math.random()}`;

        const img = new Image();
        img.src = url;
        img.onload = () => {
            setImageUrl(url);
            setLoading(false);
        };
        img.onerror = () => {
            setLoading(false);
        };
    }, [prompt]);

    useEffect(() => {
        if (open && prompt) {
            generateImage();
        }
    }, [open, prompt, generateImage]);

    return (
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
            <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h6" fontWeight="bold">
                    {title}
                </Typography>
                <IconButton onClick={onClose} aria-label="Close image viewer">
                    <Close />
                </IconButton>
            </DialogTitle>
            <DialogContent dividers sx={{ textAlign: 'center', minHeight: 400, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                {loading ? (
                    <Box sx={{ p: 4 }}>
                        <CircularProgress size={60} thickness={4} />
                        <Typography sx={{ mt: 2 }} color="text.secondary">
                            Generating visualization...
                        </Typography>
                    </Box>
                ) : imageUrl ? (
                    <Box
                        component="img"
                        src={imageUrl}
                        alt={`AI-generated visualization of ${title}`}
                        sx={{ width: '100%', height: 'auto', borderRadius: 2, boxShadow: 3 }}
                    />
                ) : (
                    <Button onClick={generateImage} aria-label="Retry image generation">Retry Generation</Button>
                )}

                {!loading && imageUrl && (
                    <Box sx={{ mt: 2, display: 'flex', gap: 2 }}>
                        <Button startIcon={<Refresh />} onClick={generateImage} variant="outlined">
                            Regenerate
                        </Button>
                    </Box>
                )}
            </DialogContent>
        </Dialog>
    );
}
