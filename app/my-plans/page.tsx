"use client";

import React, { useState } from 'react';
import {
    Container,
    Typography,
    Box,
    Grid,
    Card,
    CardContent,
    CardActions,
    Button,
    IconButton,
    Chip,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Paper,
    Tooltip,
    Divider
} from '@mui/material';
import {
    Delete,
    Visibility,
    CalendarToday,
    FitnessCenter,
    Restaurant,
    LocalFireDepartment,
    TrendingUp,
    Add,
    DeleteSweep
} from '@mui/icons-material';
import { usePlanStore, SavedPlan } from '@/lib/store/plan-store';
import PlanDisplay from '@/components/fitness/PlanDisplay';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function MyPlans() {
    const { savedPlans, deletePlan, clearAllPlans } = usePlanStore();
    const [selectedPlan, setSelectedPlan] = useState<SavedPlan | null>(null);
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [planToDelete, setPlanToDelete] = useState<string | null>(null);
    const [clearAllDialogOpen, setClearAllDialogOpen] = useState(false);

    const handleDeleteClick = (id: string) => {
        setPlanToDelete(id);
        setDeleteDialogOpen(true);
    };

    const confirmDelete = () => {
        if (planToDelete) {
            deletePlan(planToDelete);
        }
        setDeleteDialogOpen(false);
        setPlanToDelete(null);
    };

    const handleClearAll = () => {
        clearAllPlans();
        setClearAllDialogOpen(false);
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    // Handle legacy plans that use 'date' instead of 'createdAt'
    const getCreatedAt = (item: SavedPlan) => {
        return (item as SavedPlan & { date?: string }).date || item.createdAt;
    };

    const getPlanName = (item: SavedPlan) => {
        return (item as SavedPlan & { name?: string }).name || item.planName;
    };

    if (selectedPlan) {
        return (
            <Container maxWidth="md" sx={{ py: { xs: 3, md: 6 } }}>
                <Button
                    onClick={() => setSelectedPlan(null)}
                    sx={{ mb: 2 }}
                    variant="outlined"
                >
                    ← Back to History
                </Button>
                <PlanDisplay plan={selectedPlan.plan} onReset={() => setSelectedPlan(null)} />
            </Container>
        );
    }

    return (
        <Container maxWidth="lg" sx={{ py: { xs: 3, md: 6 } }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 2, mb: 4 }}>
                <Box>
                    <Typography
                        variant="h3"
                        component="h1"
                        gutterBottom
                        fontWeight="bold"
                        color="primary"
                        sx={{ fontSize: { xs: '1.75rem', sm: '2.5rem', md: '3rem' } }}
                    >
                        My Saved Plans
                    </Typography>
                    <Typography variant="subtitle1" color="text.secondary">
                        {savedPlans.length > 0
                            ? `You have ${savedPlans.length} saved plan${savedPlans.length > 1 ? 's' : ''}`
                            : 'No plans saved yet'}
                    </Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button
                        variant="contained"
                        component={Link}
                        href="/create-plan"
                        startIcon={<Add />}
                    >
                        New Plan
                    </Button>
                    {savedPlans.length > 0 && (
                        <Tooltip title="Clear all saved plans">
                            <IconButton
                                color="error"
                                onClick={() => setClearAllDialogOpen(true)}
                                aria-label="Clear all plans"
                            >
                                <DeleteSweep />
                            </IconButton>
                        </Tooltip>
                    )}
                </Box>
            </Box>

            {savedPlans.length === 0 ? (
                <Paper
                    sx={{
                        textAlign: 'center',
                        py: 10,
                        px: 4,
                        borderRadius: 4,
                        background: theme =>
                            theme.palette.mode === 'dark'
                                ? 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)'
                                : 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)'
                    }}
                >
                    <FitnessCenter sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
                    <Typography variant="h5" gutterBottom fontWeight="bold">
                        No Plans Yet
                    </Typography>
                    <Typography color="text.secondary" sx={{ mb: 3 }}>
                        Create your first personalized fitness and diet plan!
                    </Typography>
                    <Button
                        variant="contained"
                        component={Link}
                        href="/create-plan"
                        size="large"
                        startIcon={<Add />}
                    >
                        Create Your First Plan
                    </Button>
                </Paper>
            ) : (
                <Grid container spacing={3}>
                    {savedPlans.map((item, index) => (
                        <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={item.id}>
                            <Card
                                component={motion.div}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                sx={{
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    borderRadius: 3,
                                    '&:hover': {
                                        boxShadow: 6,
                                        transform: 'translateY(-4px)',
                                        transition: 'all 0.3s ease'
                                    }
                                }}
                            >
                                <CardContent sx={{ flexGrow: 1 }}>
                                    <Typography variant="h6" fontWeight="bold" gutterBottom noWrap>
                                        {getPlanName(item)}
                                    </Typography>

                                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, color: 'text.secondary' }}>
                                        <CalendarToday fontSize="small" sx={{ mr: 1 }} />
                                        <Typography variant="body2">
                                            {formatDate(getCreatedAt(item))}
                                        </Typography>
                                    </Box>

                                    {/* User Stats */}
                                    {item.userMeta && (
                                        <Box sx={{ mb: 2, p: 1.5, bgcolor: 'action.hover', borderRadius: 2 }}>
                                            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                                                {item.userMeta.bmi && (
                                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                                        <TrendingUp fontSize="small" color="primary" />
                                                        <Typography variant="caption">
                                                            BMI: {item.userMeta.bmi}
                                                        </Typography>
                                                    </Box>
                                                )}
                                                {item.userMeta.targetCalories && (
                                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                                        <LocalFireDepartment fontSize="small" color="error" />
                                                        <Typography variant="caption">
                                                            {item.userMeta.targetCalories} kcal
                                                        </Typography>
                                                    </Box>
                                                )}
                                            </Box>
                                        </Box>
                                    )}

                                    <Divider sx={{ my: 1.5 }} />

                                    {/* Plan Stats */}
                                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                                        <Chip
                                            icon={<FitnessCenter fontSize="small" />}
                                            label={`${item.plan.workoutPlan?.schedule?.length || 7} Days`}
                                            size="small"
                                            color="primary"
                                            variant="outlined"
                                        />
                                        <Chip
                                            icon={<Restaurant fontSize="small" />}
                                            label={`${item.plan.dietPlan?.meals?.length || 4} Meals`}
                                            size="small"
                                            color="secondary"
                                            variant="outlined"
                                        />
                                        {item.userMeta?.goal && (
                                            <Chip
                                                label={item.userMeta.goal.replace('_', ' ')}
                                                size="small"
                                                variant="filled"
                                                sx={{ textTransform: 'capitalize' }}
                                            />
                                        )}
                                    </Box>
                                </CardContent>

                                <CardActions sx={{ justifyContent: 'space-between', p: 2, pt: 0 }}>
                                    <Button
                                        startIcon={<Visibility />}
                                        size="small"
                                        variant="contained"
                                        onClick={() => setSelectedPlan(item)}
                                    >
                                        View Plan
                                    </Button>
                                    <Tooltip title="Delete plan">
                                        <IconButton
                                            color="error"
                                            size="small"
                                            onClick={() => handleDeleteClick(item.id)}
                                            aria-label="Delete plan"
                                        >
                                            <Delete />
                                        </IconButton>
                                    </Tooltip>
                                </CardActions>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            )}

            {/* Delete Confirmation Dialog */}
            <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
                <DialogTitle>Delete Plan?</DialogTitle>
                <DialogContent>
                    <Typography>
                        Are you sure you want to delete this plan? This action cannot be undone.
                    </Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
                    <Button onClick={confirmDelete} color="error" variant="contained">
                        Delete
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Clear All Confirmation Dialog */}
            <Dialog open={clearAllDialogOpen} onClose={() => setClearAllDialogOpen(false)}>
                <DialogTitle>Clear All Plans?</DialogTitle>
                <DialogContent>
                    <Typography>
                        Are you sure you want to delete ALL {savedPlans.length} saved plans?
                        This action cannot be undone.
                    </Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setClearAllDialogOpen(false)}>Cancel</Button>
                    <Button onClick={handleClearAll} color="error" variant="contained">
                        Clear All
                    </Button>
                </DialogActions>
            </Dialog>
        </Container>
    );
}
