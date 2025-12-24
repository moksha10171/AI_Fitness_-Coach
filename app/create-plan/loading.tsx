"use client";

import { Box, Container, Skeleton, Paper } from '@mui/material';

export default function Loading() {
    return (
        <Container maxWidth="md" sx={{ py: 6 }}>
            <Box sx={{ mb: 6, textAlign: 'center' }}>
                <Skeleton variant="text" width="60%" height={60} sx={{ mx: 'auto' }} />
                <Skeleton variant="text" width="40%" height={30} sx={{ mx: 'auto', mt: 1 }} />
            </Box>

            <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
                <Skeleton variant="text" width="30%" height={40} sx={{ mb: 2 }} />

                {/* Form field skeletons */}
                <Skeleton variant="rectangular" height={56} sx={{ mb: 3, borderRadius: 1 }} />

                <Box sx={{ display: 'flex', gap: 2 }}>
                    <Skeleton variant="rectangular" height={56} sx={{ flex: 1, borderRadius: 1 }} />
                    <Skeleton variant="rectangular" height={56} sx={{ flex: 1, borderRadius: 1 }} />
                </Box>

                <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
                    <Skeleton variant="rectangular" height={56} sx={{ flex: 1, borderRadius: 1 }} />
                    <Skeleton variant="rectangular" height={56} sx={{ flex: 1, borderRadius: 1 }} />
                </Box>

                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 4 }}>
                    <Skeleton variant="rectangular" width={120} height={42} sx={{ borderRadius: 2 }} />
                </Box>
            </Paper>
        </Container>
    );
}
