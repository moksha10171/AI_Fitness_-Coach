"use client";

import React from 'react';
import { Container, Typography, Button, Box, Grid, Paper } from '@mui/material';
import { motion } from 'framer-motion';
import { FitnessCenter, RestaurantMenu, AutoAwesome, Mic } from '@mui/icons-material';
import Link from 'next/link';

const HeroSection = () => (
  <Box
    component={motion.div}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    sx={{
      textAlign: 'center',
      py: 10,
      background: 'linear-gradient(45deg, #6366f1 30%, #a855f7 90%)',
      color: 'white',
      borderRadius: { xs: 0, md: 4 },
      mb: 6,
      mt: { xs: -4, md: 4 },
    }}
  >
    <Container maxWidth="md">
      <Typography variant="h2" component="h1" gutterBottom fontWeight="bold">
        Your Personal AI Fitness Coach
      </Typography>
      <Typography variant="h5" paragraph sx={{ opacity: 0.9, mb: 4 }}>
        Generate personalized workout and diet plans instantly with the power of Gemini AI.
      </Typography>
      <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
        <Button
          component={Link}
          href="/create-plan"
          variant="contained"
          size="large"
          color="secondary"
          sx={{ py: 1.5, px: 4, fontSize: '1.1rem' }}
        >
          Start Now
        </Button>
        <Button
          component={Link}
          href="#features"
          variant="outlined"
          size="large"
          sx={{ py: 1.5, px: 4, fontSize: '1.1rem', color: 'white', borderColor: 'white' }}
        >
          Learn More
        </Button>
      </Box>
    </Container>
  </Box>
);

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <Paper
    component={motion.div}
    whileHover={{ y: -5 }}
    elevation={2}
    sx={{ p: 4, height: '100%', textAlign: 'center', borderRadius: 4 }}
  >
    <Box sx={{ color: 'primary.main', mb: 2, display: 'flex', justifyContent: 'center' }}>
      {icon}
    </Box>
    <Typography variant="h5" component="h3" gutterBottom fontWeight="bold">
      {title}
    </Typography>
    <Typography color="text.secondary">
      {description}
    </Typography>
  </Paper>
);

export default function Home() {
  const features = [
    {
      icon: <FitnessCenter sx={{ fontSize: 50 }} />,
      title: 'Smart Workouts',
      description: 'Get daily exercise routines tailored to your goals, equipment, and fitness level.'
    },
    {
      icon: <RestaurantMenu sx={{ fontSize: 50 }} />,
      title: 'Nutrition Plans',
      description: 'Personalized meal plans with calorie breakdowns and recipes matching your dietary needs.'
    },
    {
      icon: <Mic sx={{ fontSize: 50 }} />,
      title: 'Voice Coach',
      description: 'Listen to your workout instructions and diet tips on the go with realistic AI voice.'
    },
    {
      icon: <AutoAwesome sx={{ fontSize: 50 }} />,
      title: 'AI Visuals',
      description: 'Visualize your exercises and meals with generated images to guide you perfectly.'
    }
  ];

  return (
    <Container maxWidth="lg" sx={{ pb: 8 }}>
      <HeroSection />

      <Typography variant="h3" component="h2" textAlign="center" fontWeight="bold" sx={{ mb: 6 }} id="features">
        Why Choose AI Coach?
      </Typography>

      <Grid container spacing={4}>
        {features.map((feature, index) => (
          <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
            <FeatureCard {...feature} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
