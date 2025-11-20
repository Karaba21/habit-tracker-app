import React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { BORDER_RADIUS, COLORS, SHADOWS, SPACING } from '../../constants/theme';

interface CardProps {
    children: React.ReactNode;
    style?: StyleProp<ViewStyle>;
    variant?: 'default' | 'outlined';
}

export const Card: React.FC<CardProps> = ({ children, style, variant = 'default' }) => {
    return (
        <View style={[
            styles.card,
            variant === 'default' ? styles.shadow : styles.outlined,
            style
        ]}>
            {children}
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: COLORS.background,
        borderRadius: BORDER_RADIUS.l,
        padding: SPACING.m,
    },
    shadow: {
        ...SHADOWS.small,
        backgroundColor: COLORS.surface, // Slightly different bg for cards
    },
    outlined: {
        borderWidth: 1,
        borderColor: COLORS.border,
        backgroundColor: 'transparent',
    },
});
