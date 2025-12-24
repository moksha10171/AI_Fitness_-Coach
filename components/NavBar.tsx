"use client";

import React, { useState } from 'react';
import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    IconButton,
    Box,
    Container,
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemText,
    ListItemIcon,
    Divider,
    useMediaQuery,
    useTheme
} from '@mui/material';
import {
    Brightness4,
    Brightness7,
    FitnessCenter,
    Menu as MenuIcon,
    Home,
    Add,
    History,
    Close
} from '@mui/icons-material';
import { useColorMode } from '@/app/providers';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
    { label: 'Home', href: '/', icon: <Home /> },
    { label: 'Create Plan', href: '/create-plan', icon: <Add /> },
    { label: 'History', href: '/my-plans', icon: <History /> },
];

export default function NavBar() {
    const { mode, toggleColorMode } = useColorMode();
    const pathname = usePathname();
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const [mobileOpen, setMobileOpen] = useState(false);

    const isActive = (path: string) => pathname === path;

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    const drawer = (
        <Box sx={{ width: 280 }} role="navigation" aria-label="Mobile navigation">
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2 }}>
                <Typography variant="h6" fontWeight="bold" color="primary">
                    AI FIT COACH
                </Typography>
                <IconButton onClick={handleDrawerToggle} aria-label="Close menu">
                    <Close />
                </IconButton>
            </Box>
            <Divider />
            <List>
                {navItems.map((item) => (
                    <ListItem key={item.href} disablePadding>
                        <ListItemButton
                            component={Link}
                            href={item.href}
                            selected={isActive(item.href)}
                            onClick={handleDrawerToggle}
                            sx={{
                                '&.Mui-selected': {
                                    backgroundColor: 'primary.light',
                                    color: 'primary.contrastText',
                                    '& .MuiListItemIcon-root': {
                                        color: 'primary.contrastText',
                                    },
                                },
                            }}
                        >
                            <ListItemIcon sx={{ color: isActive(item.href) ? 'inherit' : 'text.secondary' }}>
                                {item.icon}
                            </ListItemIcon>
                            <ListItemText primary={item.label} />
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>
            <Divider sx={{ my: 2 }} />
            <Box sx={{ px: 2 }}>
                <Button
                    fullWidth
                    variant="outlined"
                    onClick={toggleColorMode}
                    startIcon={mode === 'dark' ? <Brightness7 /> : <Brightness4 />}
                    aria-label={`Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`}
                >
                    {mode === 'dark' ? 'Light Mode' : 'Dark Mode'}
                </Button>
            </Box>
        </Box>
    );

    return (
        <>
            <AppBar
                position="sticky"
                color="default"
                elevation={1}
                sx={{ bgcolor: 'background.paper' }}
                component="nav"
                aria-label="Main navigation"
            >
                <Container maxWidth="lg">
                    <Toolbar disableGutters sx={{ minHeight: { xs: 56, md: 64 } }}>
                        {/* Mobile Menu Button */}
                        {isMobile && (
                            <IconButton
                                color="inherit"
                                aria-label="Open navigation menu"
                                edge="start"
                                onClick={handleDrawerToggle}
                                sx={{ mr: 2 }}
                            >
                                <MenuIcon />
                            </IconButton>
                        )}

                        {/* Logo */}
                        <FitnessCenter sx={{ display: 'flex', mr: 1, color: 'primary.main' }} />
                        <Typography
                            variant="h6"
                            noWrap
                            component={Link}
                            href="/"
                            sx={{
                                mr: 2,
                                fontWeight: 700,
                                letterSpacing: '.1rem',
                                color: 'inherit',
                                textDecoration: 'none',
                                flexGrow: { xs: 1, md: 0 },
                            }}
                        >
                            AI FIT COACH
                        </Typography>

                        {/* Desktop Navigation */}
                        {!isMobile && (
                            <Box sx={{ flexGrow: 1, display: 'flex', gap: 1, ml: 4 }}>
                                {navItems.map((item) => (
                                    <Button
                                        key={item.href}
                                        component={Link}
                                        href={item.href}
                                        color={isActive(item.href) ? 'primary' : 'inherit'}
                                        variant={isActive(item.href) ? 'outlined' : 'text'}
                                        aria-current={isActive(item.href) ? 'page' : undefined}
                                    >
                                        {item.label}
                                    </Button>
                                ))}
                            </Box>
                        )}

                        {/* Theme Toggle (Desktop) */}
                        {!isMobile && (
                            <IconButton
                                onClick={toggleColorMode}
                                color="inherit"
                                aria-label={`Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`}
                            >
                                {mode === 'dark' ? <Brightness7 /> : <Brightness4 />}
                            </IconButton>
                        )}
                    </Toolbar>
                </Container>
            </AppBar>

            {/* Mobile Drawer */}
            <Drawer
                variant="temporary"
                open={mobileOpen}
                onClose={handleDrawerToggle}
                ModalProps={{ keepMounted: true }}
                sx={{
                    display: { xs: 'block', md: 'none' },
                    '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 280 },
                }}
            >
                {drawer}
            </Drawer>
        </>
    );
}
