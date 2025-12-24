"use client";

import React, { useState, useMemo } from 'react';
import {
    Box,
    Typography,
    Paper,
    Tabs,
    Tab,
    Card,
    CardContent,
    Chip,
    List,
    ListItem,
    ListItemText,
    ListItemIcon,
    Divider,
    Button,
    Grid,
    IconButton,
    Tooltip,
    Snackbar,
    Alert,
    useMediaQuery,
    useTheme,
    Stack
} from '@mui/material';
import {
    FitnessCenter,
    RestaurantMenu,
    Timer,
    LocalFireDepartment,
    Image as ImageIcon,
    PictureAsPdf,
    Refresh,
    TipsAndUpdates,
    Save,
    CalendarMonth,
    Scale,
    WbSunny,
    NightsStay,
    Opacity
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import VoiceControl from './VoiceControl';
import ImageViewer from './ImageViewer';
import { exportPlanToPDF } from '@/lib/utils/export';
import { usePlanStore } from '@/lib/store/plan-store';

import { PlanData, WorkoutDay, Exercise, Meal } from '@/types';

interface PlanDisplayProps {
    plan: PlanData;
    onReset: () => void;
}

export default function PlanDisplay({ plan, onReset }: PlanDisplayProps) {
    const [tabValue, setTabValue] = useState(0);
    const [imageState, setImageState] = useState<{ open: boolean; prompt: string; title: string }>({
        open: false,
        prompt: '',
        title: ''
    });
    const { savePlan } = usePlanStore();
    const [showSaveSuccess, setShowSaveSuccess] = useState(false);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

    const handleSave = () => {
        savePlan(plan);
        setShowSaveSuccess(true);
    };

    const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
        setTabValue(newValue);
    };

    const handleImageClick = (prompt: string, title: string) => {
        setImageState({ open: true, prompt, title });
    };

    // Calculate plan stats
    const planStats = useMemo(() => {
        const workoutDays = plan.workoutPlan?.schedule?.filter(d => d.exercises?.length > 0)?.length || 0;
        const restDays = (plan.workoutPlan?.schedule?.length || 7) - workoutDays;
        const totalExercises = plan.workoutPlan?.schedule?.reduce((sum, d) => sum + (d.exercises?.length || 0), 0) || 0;
        const totalCalories = plan.dietPlan?.dailyCalories || plan.dietPlan?.meals?.reduce((sum, m) => sum + (m.calories || 0), 0) || 0;
        const totalMeals = plan.dietPlan?.meals?.length || 0;

        return { workoutDays, restDays, totalExercises, totalCalories, totalMeals };
    }, [plan]);

    const textToRead = useMemo(() => {
        if (tabValue === 0) {
            return `Workout Plan. ${plan.workoutPlan?.summary || ''} ${plan.workoutPlan?.schedule?.map(d => `Day ${d.day}, ${d.focus}. ${d.exercises?.length || 0} exercises.`).join(' ') || ''}`;
        } else {
            return `Diet Plan. ${plan.dietPlan?.meals?.map(m => `For ${m.type}, have ${m.name}.`).join(' ') || ''} Tips: ${plan.dietPlan?.tips?.join(' ') || ''}`;
        }
    }, [plan, tabValue]);

    return (
        <Box component={motion.div} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            {/* Motivation Banner */}
            <Paper
                elevation={0}
                sx={{
                    p: { xs: 2, sm: 3 },
                    mb: 3,
                    background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                    color: 'white',
                    borderRadius: 4
                }}
            >
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <TipsAndUpdates sx={{ mr: 1 }} />
                    <Typography variant="overline" fontWeight="bold">
                        Daily Motivation
                    </Typography>
                </Box>
                <Typography variant={isMobile ? "body1" : "h5"} fontStyle="italic" fontWeight="500">
                    "{plan.motivation}"
                </Typography>
            </Paper>

            {/* Stats Summary */}
            <Paper elevation={2} sx={{ p: 2, mb: 3, borderRadius: 3 }}>
                <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    spacing={2}
                    divider={<Divider orientation={isMobile ? "horizontal" : "vertical"} flexItem />}
                    justifyContent="space-around"
                    alignItems="center"
                >
                    <Box sx={{ textAlign: 'center' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.5 }}>
                            <CalendarMonth color="primary" />
                            <Typography variant="h5" fontWeight="bold">{planStats.workoutDays}</Typography>
                        </Box>
                        <Typography variant="caption" color="text.secondary">Workout Days</Typography>
                    </Box>
                    <Box sx={{ textAlign: 'center' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.5 }}>
                            <FitnessCenter color="secondary" />
                            <Typography variant="h5" fontWeight="bold">{planStats.totalExercises}</Typography>
                        </Box>
                        <Typography variant="caption" color="text.secondary">Exercises</Typography>
                    </Box>
                    <Box sx={{ textAlign: 'center' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.5 }}>
                            <LocalFireDepartment color="error" />
                            <Typography variant="h5" fontWeight="bold">{planStats.totalCalories}</Typography>
                        </Box>
                        <Typography variant="caption" color="text.secondary">Daily Calories</Typography>
                    </Box>
                    <Box sx={{ textAlign: 'center' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.5 }}>
                            <RestaurantMenu color="success" />
                            <Typography variant="h5" fontWeight="bold">{planStats.totalMeals}</Typography>
                        </Box>
                        <Typography variant="caption" color="text.secondary">Meals/Day</Typography>
                    </Box>
                </Stack>
            </Paper>

            {/* Tabs */}
            <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
                <Tabs value={tabValue} onChange={handleTabChange} centered variant="fullWidth">
                    <Tab icon={<FitnessCenter />} label={isMobile ? "Workout" : "Workout Plan"} />
                    <Tab icon={<RestaurantMenu />} label={isMobile ? "Diet" : "Diet Plan"} />
                </Tabs>
            </Box>

            {/* Actions Bar */}
            <Box sx={{
                display: 'flex',
                justifyContent: { xs: 'center', sm: 'flex-end' },
                gap: 1,
                mb: 3,
                alignItems: 'center',
                flexWrap: 'wrap'
            }}>
                <VoiceControl textToRead={textToRead} />
                <Button
                    startIcon={<Save />}
                    variant="outlined"
                    size="small"
                    onClick={handleSave}
                    color="secondary"
                    aria-label="Save plan to history"
                >
                    {isMobile ? "Save" : "Save Plan"}
                </Button>
                <Button
                    startIcon={<PictureAsPdf />}
                    variant="outlined"
                    size="small"
                    onClick={() => exportPlanToPDF(plan)}
                    aria-label="Export plan as PDF"
                >
                    {isMobile ? "PDF" : "Export PDF"}
                </Button>
                <Button
                    startIcon={<Refresh />}
                    onClick={onReset}
                    color="error"
                    size="small"
                    variant="outlined"
                    aria-label="Reset and create new plan"
                >
                    {isMobile ? "New" : "New Plan"}
                </Button>
            </Box>

            {/* Workout Tab */}
            {tabValue === 0 && (
                <Box>
                    <Typography variant="h5" gutterBottom fontWeight="bold">
                        Weekly Schedule
                    </Typography>
                    <Typography color="text.secondary" paragraph>
                        {plan.workoutPlan?.summary}
                    </Typography>
                    {plan.workoutPlan?.weeklyVolume && (
                        <Chip
                            icon={<Scale />}
                            label={`Weekly Volume: ${plan.workoutPlan.weeklyVolume}`}
                            sx={{ mb: 2 }}
                            variant="outlined"
                        />
                    )}

                    <Grid container spacing={3}>
                        {plan.workoutPlan?.schedule?.map((day: WorkoutDay, index: number) => (
                            <Grid size={{ xs: 12 }} key={index}>
                                <Card
                                    variant="outlined"
                                    sx={{
                                        borderRadius: 3,
                                        borderLeft: day.isRestDay ? '4px solid' : 'none',
                                        borderLeftColor: day.isRestDay ? 'success.main' : 'transparent'
                                    }}
                                >
                                    <CardContent>
                                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, flexWrap: 'wrap', gap: 1 }}>
                                            <Typography variant="h6" color="primary" fontWeight="bold">
                                                {day.day}: {day.focus}
                                            </Typography>
                                            <Box sx={{ display: 'flex', gap: 1 }}>
                                                {day.isRestDay ? (
                                                    <Chip label="Rest Day" color="success" size="small" />
                                                ) : (
                                                    <Chip label={`${day.exercises?.length || 0} Exercises`} size="small" />
                                                )}
                                            </Box>
                                        </Box>

                                        {/* Warmup/Cooldown */}
                                        {!day.isRestDay && (day.warmup || day.cooldown) && (
                                            <Box sx={{ display: 'flex', gap: 2, mb: 2, flexWrap: 'wrap' }}>
                                                {day.warmup && (
                                                    <Chip icon={<WbSunny />} label={`Warmup: ${day.warmup}`} size="small" variant="outlined" color="warning" />
                                                )}
                                                {day.cooldown && (
                                                    <Chip icon={<NightsStay />} label={`Cooldown: ${day.cooldown}`} size="small" variant="outlined" color="info" />
                                                )}
                                            </Box>
                                        )}

                                        <Divider sx={{ mb: 2 }} />

                                        {day.isRestDay ? (
                                            <Typography color="text.secondary" sx={{ py: 2, textAlign: 'center' }}>
                                                Take this day to recover and let your muscles rebuild. Stay hydrated! 💪
                                            </Typography>
                                        ) : (
                                            <List disablePadding>
                                                {day.exercises?.map((exercise: Exercise, idx: number) => (
                                                    <ListItem
                                                        key={idx}
                                                        sx={{
                                                            border: '1px solid',
                                                            borderColor: 'divider',
                                                            borderRadius: 2,
                                                            mb: 1.5,
                                                            flexDirection: { xs: 'column', md: 'row' },
                                                            alignItems: { xs: 'flex-start', md: 'center' },
                                                            gap: 1
                                                        }}
                                                    >
                                                        <ListItemText
                                                            primary={
                                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                                    {exercise.name}
                                                                    {exercise.difficulty && (
                                                                        <Chip
                                                                            label={exercise.difficulty}
                                                                            size="small"
                                                                            color={exercise.difficulty === 'beginner' ? 'success' : exercise.difficulty === 'intermediate' ? 'warning' : 'error'}
                                                                            sx={{ fontSize: '0.65rem', height: 20 }}
                                                                        />
                                                                    )}
                                                                </Box>
                                                            }
                                                            secondary={exercise.tips}
                                                            primaryTypographyProps={{ fontWeight: 600 }}
                                                            sx={{ flex: 1, width: '100%' }}
                                                        />

                                                        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', alignItems: 'center' }}>
                                                            <Chip label={`${exercise.sets} Sets`} size="small" variant="outlined" />
                                                            <Chip label={exercise.reps} size="small" variant="outlined" />
                                                            <Chip icon={<Timer />} label={exercise.rest} size="small" variant="outlined" />
                                                            <Tooltip title="View Exercise Visual">
                                                                <IconButton
                                                                    color="secondary"
                                                                    size="small"
                                                                    onClick={() => handleImageClick(exercise.imagePrompt || exercise.name, exercise.name)}
                                                                    aria-label={`View visual for ${exercise.name}`}
                                                                >
                                                                    <ImageIcon fontSize="small" />
                                                                </IconButton>
                                                            </Tooltip>
                                                        </Box>
                                                    </ListItem>
                                                ))}
                                            </List>
                                        )}
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Box>
            )}

            {/* Diet Tab */}
            {tabValue === 1 && (
                <Box>
                    <Typography variant="h5" gutterBottom fontWeight="bold">
                        Daily Meal Plan
                    </Typography>

                    {/* Macro Split */}
                    {plan.dietPlan?.macroSplit && (
                        <Box sx={{ display: 'flex', gap: 1, mb: 3, flexWrap: 'wrap' }}>
                            <Chip label={`Protein: ${plan.dietPlan.macroSplit.protein}`} color="primary" />
                            <Chip label={`Carbs: ${plan.dietPlan.macroSplit.carbs}`} color="secondary" />
                            <Chip label={`Fats: ${plan.dietPlan.macroSplit.fats}`} color="warning" />
                        </Box>
                    )}

                    {/* Hydration */}
                    {plan.dietPlan?.hydration && (
                        <Paper variant="outlined" sx={{ p: 2, mb: 3, borderRadius: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Opacity color="info" />
                            <Typography variant="body2">
                                <strong>Hydration Goal:</strong> {plan.dietPlan.hydration}
                            </Typography>
                        </Paper>
                    )}

                    <Grid container spacing={3}>
                        {plan.dietPlan?.meals?.map((meal: Meal, index: number) => (
                            <Grid size={{ xs: 12, sm: 6, lg: 3 }} key={index}>
                                <Card variant="outlined" sx={{ borderRadius: 3, height: '100%' }}>
                                    <CardContent>
                                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                                            <Typography variant="subtitle2" color="secondary" fontWeight="bold">
                                                {meal.type} {meal.time && `• ${meal.time}`}
                                            </Typography>
                                            <Tooltip title="View Meal Image">
                                                <IconButton
                                                    color="secondary"
                                                    size="small"
                                                    onClick={() => handleImageClick(meal.imagePrompt || meal.name, meal.name)}
                                                    aria-label={`View image of ${meal.name}`}
                                                >
                                                    <ImageIcon fontSize="small" />
                                                </IconButton>
                                            </Tooltip>
                                        </Box>
                                        <Typography variant="h6" fontWeight="bold" gutterBottom>
                                            {meal.name}
                                        </Typography>

                                        <Box sx={{ display: 'flex', gap: 0.5, mb: 2, flexWrap: 'wrap' }}>
                                            <Chip icon={<LocalFireDepartment />} label={`${meal.calories} kcal`} size="small" color="primary" variant="filled" />
                                            {meal.prepTime && <Chip icon={<Timer />} label={meal.prepTime} size="small" variant="outlined" />}
                                        </Box>

                                        <Box sx={{ display: 'flex', gap: 0.5, mb: 2, flexWrap: 'wrap' }}>
                                            <Chip label={`P: ${meal.macros.protein}`} size="small" />
                                            <Chip label={`C: ${meal.macros.carbs}`} size="small" />
                                            <Chip label={`F: ${meal.macros.fats}`} size="small" />
                                        </Box>

                                        <Divider sx={{ my: 1 }} />
                                        <List dense disablePadding>
                                            {meal.items?.map((item: string, idx: number) => (
                                                <ListItem key={idx} disablePadding sx={{ py: 0.25 }}>
                                                    <ListItemText primary={`• ${item}`} primaryTypographyProps={{ variant: 'body2' }} />
                                                </ListItem>
                                            ))}
                                        </List>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>

                    {/* Tips Section */}
                    {plan.dietPlan?.tips && plan.dietPlan.tips.length > 0 && (
                        <Paper elevation={1} sx={{ mt: 4, p: 3, borderRadius: 3 }}>
                            <Typography variant="h6" gutterBottom fontWeight="bold">
                                💡 Nutrition Tips
                            </Typography>
                            <List dense>
                                {plan.dietPlan.tips.map((tip: string, idx: number) => (
                                    <ListItem key={idx}>
                                        <ListItemIcon><TipsAndUpdates color="warning" /></ListItemIcon>
                                        <ListItemText primary={tip} />
                                    </ListItem>
                                ))}
                            </List>
                        </Paper>
                    )}
                </Box>
            )}

            <ImageViewer
                open={imageState.open}
                onClose={() => setImageState({ ...imageState, open: false })}
                prompt={imageState.prompt}
                title={imageState.title}
            />
            <Snackbar open={showSaveSuccess} autoHideDuration={3000} onClose={() => setShowSaveSuccess(false)}>
                <Alert severity="success" sx={{ width: '100%' }} onClose={() => setShowSaveSuccess(false)}>
                    Plan saved successfully! View it in My Plans.
                </Alert>
            </Snackbar>
        </Box>
    );
}
