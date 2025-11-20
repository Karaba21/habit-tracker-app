import { LinearGradient } from 'expo-linear-gradient';
import { ReactNode } from 'react';
import { StyleSheet, ViewProps } from 'react-native';

interface GradientBackgroundProps extends ViewProps {
    children: ReactNode;
    colors?: [string, string, ...string[]];
}

export function GradientBackground({ children, style, colors, ...props }: GradientBackgroundProps) {
    // Default to a subtle violet-slate gradient if no colors provided
    const defaultColors: [string, string, ...string[]] = ['#f8fafc', '#eef2ff', '#e0e7ff'];
    const darkColors: [string, string, ...string[]] = ['#020617', '#1e1b4b', '#2e1065'];

    // Note: In a real app we'd detect theme here, but for now we'll let the parent control or default to light
    // For this "colorful" request, let's default to something vibrant but readable

    return (
        <LinearGradient
            colors={colors || defaultColors}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[StyleSheet.absoluteFill, style]}
            {...props}
        >
            {children}
        </LinearGradient>
    );
}
