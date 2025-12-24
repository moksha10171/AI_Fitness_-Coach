"use client";

import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
    Box,
    Button,
    TextField,
    MenuItem,
    Typography,
    Stepper,
    Step,
    StepLabel,
    Paper,
    Grid,
    RadioGroup,
    FormControlLabel,
    Radio,
    FormControl,
    FormLabel,
    CircularProgress
} from '@mui/material';
import { motion } from 'framer-motion';

// Validation Schema
const schema = z.object({
    name: z.string().min(2, "Name is required"),
    age: z.coerce.number().min(10).max(100),
    gender: z.string().min(1, "Gender is required"),
    height: z.coerce.number().min(50).max(300),
    weight: z.coerce.number().min(20).max(500),
    goal: z.string().min(1, "Fitness goal is required"),
    level: z.string().min(1, "Fitness level is required"),
    location: z.string().min(1, "Workout location is required"),
    diet: z.string().min(1, "Dietary preference is required"),
    medical: z.string().optional(),
    stressLevel: z.string().optional(),
});

export type UserData = z.infer<typeof schema>;

interface UserDetailsFormProps {
    onSubmit: (data: UserData) => void;
    isLoading: boolean;
}

const steps = ['Personal Details', 'Fitness Profile', 'Preferences'];

export default function UserDetailsForm({ onSubmit, isLoading }: UserDetailsFormProps) {
    const [activeStep, setActiveStep] = useState(0);
    const { control, handleSubmit, formState: { errors }, trigger } = useForm<UserData>({
        resolver: zodResolver(schema),
        defaultValues: {
            name: '',
            age: 25,
            gender: 'male',
            height: 170,
            weight: 70,
            goal: 'weight_loss',
            level: 'beginner',
            location: 'gym',
            diet: 'non_vegetarian',
            medical: '',
            stressLevel: 'moderate',
        }
    });

    const handleNext = async () => {
        let isValid = false;
        if (activeStep === 0) {
            isValid = await trigger(['name', 'age', 'gender', 'height', 'weight']);
        } else if (activeStep === 1) {
            isValid = await trigger(['goal', 'level', 'location']);
        } else {
            isValid = await trigger(['diet', 'medical']);
        }

        if (isValid) {
            if (activeStep === steps.length - 1) {
                handleSubmit(onSubmit)();
            } else {
                setActiveStep((prev) => prev + 1);
            }
        }
    };

    const handleBack = () => {
        setActiveStep((prev) => prev - 1);
    };

    return (
        <Box>
            <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 4 }}>
                {steps.map((label) => (
                    <Step key={label}>
                        <StepLabel>{label}</StepLabel>
                    </Step>
                ))}
            </Stepper>

            <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
                <form>
                    <motion.div
                        key={activeStep}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                    >
                        {activeStep === 0 && (
                            <Grid container spacing={3}>
                                <Grid size={{ xs: 12 }}>
                                    <Controller
                                        name="name"
                                        control={control}
                                        render={({ field }) => (
                                            <TextField {...field} label="Full Name" fullWidth error={!!errors.name} helperText={errors.name?.message} />
                                        )}
                                    />
                                </Grid>
                                <Grid size={{ xs: 6 }}>
                                    <Controller
                                        name="age"
                                        control={control}
                                        render={({ field }) => (
                                            <TextField {...field} type="number" label="Age" fullWidth error={!!errors.age} helperText={errors.age?.message} />
                                        )}
                                    />
                                </Grid>
                                <Grid size={{ xs: 6 }}>
                                    <Controller
                                        name="gender"
                                        control={control}
                                        render={({ field }) => (
                                            <TextField {...field} select label="Gender" fullWidth error={!!errors.gender}>
                                                <MenuItem value="male">Male</MenuItem>
                                                <MenuItem value="female">Female</MenuItem>
                                                <MenuItem value="other">Other</MenuItem>
                                            </TextField>
                                        )}
                                    />
                                </Grid>
                                <Grid size={{ xs: 6 }}>
                                    <Controller
                                        name="height"
                                        control={control}
                                        render={({ field }) => (
                                            <TextField {...field} type="number" label="Height (cm)" fullWidth error={!!errors.height} helperText={errors.height?.message} />
                                        )}
                                    />
                                </Grid>
                                <Grid size={{ xs: 6 }}>
                                    <Controller
                                        name="weight"
                                        control={control}
                                        render={({ field }) => (
                                            <TextField {...field} type="number" label="Weight (kg)" fullWidth error={!!errors.weight} helperText={errors.weight?.message} />
                                        )}
                                    />
                                </Grid>
                            </Grid>
                        )}

                        {activeStep === 1 && (
                            <Grid container spacing={3}>
                                <Grid size={{ xs: 12 }}>
                                    <Controller
                                        name="goal"
                                        control={control}
                                        render={({ field }) => (
                                            <TextField {...field} select label="Fitness Goal" fullWidth error={!!errors.goal}>
                                                <MenuItem value="weight_loss">Weight Loss</MenuItem>
                                                <MenuItem value="muscle_gain">Muscle Gain</MenuItem>
                                                <MenuItem value="maintenance">Maintenance</MenuItem>
                                                <MenuItem value="endurance">Endurance Training</MenuItem>
                                                <MenuItem value="flexibility">Flexibility & Yoga</MenuItem>
                                            </TextField>
                                        )}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12 }}>
                                    <FormControl component="fieldset">
                                        <FormLabel component="legend">Fitness Level</FormLabel>
                                        <Controller
                                            name="level"
                                            control={control}
                                            render={({ field }) => (
                                                <RadioGroup {...field} row>
                                                    <FormControlLabel value="beginner" control={<Radio />} label="Beginner" />
                                                    <FormControlLabel value="intermediate" control={<Radio />} label="Intermediate" />
                                                    <FormControlLabel value="advanced" control={<Radio />} label="Advanced" />
                                                </RadioGroup>
                                            )}
                                        />
                                    </FormControl>
                                </Grid>
                                <Grid size={{ xs: 12 }}>
                                    <Controller
                                        name="location"
                                        control={control}
                                        render={({ field }) => (
                                            <TextField {...field} select label="Preferred Workout Location" fullWidth>
                                                <MenuItem value="gym">Gym</MenuItem>
                                                <MenuItem value="home">Home</MenuItem>
                                                <MenuItem value="outdoor">Outdoor</MenuItem>
                                            </TextField>
                                        )}
                                    />
                                </Grid>
                            </Grid>
                        )}

                        {activeStep === 2 && (
                            <Grid container spacing={3}>
                                <Grid size={{ xs: 12 }}>
                                    <Controller
                                        name="diet"
                                        control={control}
                                        render={({ field }) => (
                                            <TextField {...field} select label="Dietary Preference" fullWidth error={!!errors.diet}>
                                                <MenuItem value="vegetarian">Vegetarian</MenuItem>
                                                <MenuItem value="non_vegetarian">Non-Vegetarian</MenuItem>
                                                <MenuItem value="vegan">Vegan</MenuItem>
                                                <MenuItem value="keto">Keto</MenuItem>
                                                <MenuItem value="paleo">Paleo</MenuItem>
                                            </TextField>
                                        )}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12 }}>
                                    <Controller
                                        name="medical"
                                        control={control}
                                        render={({ field }) => (
                                            <TextField
                                                {...field}
                                                label="Medical History / Injuries (Optional)"
                                                multiline
                                                rows={3}
                                                fullWidth
                                                placeholder="e.g. Lower back pain, asthma..."
                                            />
                                        )}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <Controller
                                        name="stressLevel"
                                        control={control}
                                        render={({ field }) => (
                                            <TextField
                                                {...field}
                                                select
                                                label="Stress Level (Optional)"
                                                fullWidth
                                                aria-label="Select your current stress level"
                                            >
                                                <MenuItem value="low">Low - Relaxed lifestyle</MenuItem>
                                                <MenuItem value="moderate">Moderate - Regular stress</MenuItem>
                                                <MenuItem value="high">High - Very stressful</MenuItem>
                                            </TextField>
                                        )}
                                    />
                                </Grid>
                            </Grid>
                        )}

                        <Box sx={{ display: 'flex', flexDirection: 'row', pt: 4 }}>
                            <Button
                                color="inherit"
                                disabled={activeStep === 0}
                                onClick={handleBack}
                                sx={{ mr: 1 }}
                            >
                                Back
                            </Button>
                            <Box sx={{ flex: '1 1 auto' }} />
                            <Button onClick={handleNext} variant="contained" disabled={isLoading}>
                                {isLoading ? <CircularProgress size={24} /> : activeStep === steps.length - 1 ? 'Generate Plan' : 'Next'}
                            </Button>
                        </Box>
                    </motion.div>
                </form>
            </Paper>
        </Box>
    );
}
