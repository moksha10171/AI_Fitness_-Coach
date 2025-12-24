"use client";

import React, { useState, useEffect, useRef } from 'react';
import { IconButton, Box, Tooltip, CircularProgress } from '@mui/material';
import { PlayArrow, Pause, Stop, VolumeUp } from '@mui/icons-material';

interface VoiceControlProps {
    textToRead: string;
}

export default function VoiceControl({ textToRead }: VoiceControlProps) {
    const [isPlaying, setIsPlaying] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [useElevenLabs, setUseElevenLabs] = useState(true);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [browserVoice, setBrowserVoice] = useState<SpeechSynthesisVoice | null>(null);

    useEffect(() => {
        // Load browser voices as fallback
        const loadVoices = () => {
            const availableVoices = window.speechSynthesis.getVoices();
            const preferred = availableVoices.find(v => v.name.includes('Google') && v.lang.includes('en')) || availableVoices[0];
            setBrowserVoice(preferred);
        };

        loadVoices();
        window.speechSynthesis.onvoiceschanged = loadVoices;

        return () => {
            window.speechSynthesis.cancel();
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current = null;
            }
        };
    }, []);

    // ElevenLabs TTS
    const speakWithElevenLabs = async () => {
        setIsLoading(true);
        try {
            const response = await fetch('/api/tts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text: textToRead }),
            });

            if (!response.ok) {
                const error = await response.json();
                if (error.fallback) {
                    console.log('Falling back to browser TTS');
                    setUseElevenLabs(false);
                    speakWithBrowser();
                    return;
                }
                throw new Error(error.error);
            }

            const audioBlob = await response.blob();
            const audioUrl = URL.createObjectURL(audioBlob);

            if (audioRef.current) {
                audioRef.current.pause();
            }

            audioRef.current = new Audio(audioUrl);
            audioRef.current.onended = () => {
                setIsPlaying(false);
                setIsPaused(false);
                URL.revokeObjectURL(audioUrl);
            };
            audioRef.current.onerror = () => {
                setIsPlaying(false);
                setUseElevenLabs(false);
                speakWithBrowser();
            };

            await audioRef.current.play();
            setIsPlaying(true);
        } catch (error) {
            console.error('ElevenLabs error:', error);
            setUseElevenLabs(false);
            speakWithBrowser();
        } finally {
            setIsLoading(false);
        }
    };

    // Browser TTS fallback
    const speakWithBrowser = () => {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(textToRead);
        if (browserVoice) utterance.voice = browserVoice;
        utterance.rate = 0.9;
        utterance.pitch = 1;

        utterance.onend = () => {
            setIsPlaying(false);
            setIsPaused(false);
        };

        window.speechSynthesis.speak(utterance);
        setIsPlaying(true);
        setIsLoading(false);
    };

    const handleSpeak = () => {
        if (isPaused) {
            // Resume
            if (useElevenLabs && audioRef.current) {
                audioRef.current.play();
            } else {
                window.speechSynthesis.resume();
            }
            setIsPaused(false);
            setIsPlaying(true);
        } else {
            // Start new
            if (useElevenLabs) {
                speakWithElevenLabs();
            } else {
                speakWithBrowser();
            }
        }
    };

    const handlePause = () => {
        if (useElevenLabs && audioRef.current) {
            audioRef.current.pause();
        } else {
            window.speechSynthesis.pause();
        }
        setIsPaused(true);
        setIsPlaying(false);
    };

    const handleStop = () => {
        if (useElevenLabs && audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
        } else {
            window.speechSynthesis.cancel();
        }
        setIsPlaying(false);
        setIsPaused(false);
    };

    return (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {isLoading ? (
                <CircularProgress size={24} />
            ) : !isPlaying && !isPaused ? (
                <Tooltip title={useElevenLabs ? "Read Plan (ElevenLabs)" : "Read Plan"}>
                    <IconButton onClick={handleSpeak} color="primary" aria-label="Read plan aloud">
                        <VolumeUp />
                    </IconButton>
                </Tooltip>
            ) : (
                <>
                    {isPlaying ? (
                        <IconButton onClick={handlePause} color="warning" aria-label="Pause reading"><Pause /></IconButton>
                    ) : (
                        <IconButton onClick={handleSpeak} color="success" aria-label="Resume reading"><PlayArrow /></IconButton>
                    )}
                    <IconButton onClick={handleStop} color="error" aria-label="Stop reading"><Stop /></IconButton>
                </>
            )}
        </Box>
    );
}
