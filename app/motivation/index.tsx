import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ScreenLayout } from '../../src/components/ui/ScreenLayout';
import { COLORS, FONT_SIZE, SPACING } from '../../src/constants/theme';

export default function MotivationScreen() {
    return (
        <ScreenLayout>
            <View style={styles.container}>
                <Text style={styles.emoji}>✨</Text>
                <Text style={styles.title}>Daily Motivation</Text>
                <Text style={styles.quote}>
                    "Success is not final, failure is not fatal: it is the courage to continue that counts."
                </Text>
                <Text style={styles.author}>- Winston Churchill</Text>
            </View>
        </ScreenLayout>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: SPACING.l,
    },
    emoji: {
        fontSize: 60,
        marginBottom: SPACING.l,
    },
    title: {
        fontSize: FONT_SIZE.xl,
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: SPACING.xl,
    },
    quote: {
        fontSize: FONT_SIZE.l,
        fontStyle: 'italic',
        color: COLORS.text,
        textAlign: 'center',
        marginBottom: SPACING.m,
        lineHeight: 28,
    },
    author: {
        fontSize: FONT_SIZE.m,
        color: COLORS.textSecondary,
        fontWeight: '500',
    },
});
